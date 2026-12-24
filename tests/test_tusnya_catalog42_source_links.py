import importlib.util,json,shutil,tempfile,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('catalog42',ROOT/'scripts/check-tusnya-catalog42-source-links.py')
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class Catalog42Tests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.root=Path(self.tmp.name);self.path=self.root/m.DEFAULT.relative_to(ROOT)
        shutil.copytree(ROOT/'docs/editorial-sources',self.root/'docs/editorial-sources')
        self.l=json.loads(self.path.read_text())
        prev=json.loads((ROOT/self.l['priorV34Ledger']['path']).read_text())
        for rec in [self.l[k] for k in ('proposal','gate','approved','retagProposal','retagGate','media67Proposal','media67Gate','nutellaProposal','nutellaGate','mediaCredits','media67OriginalAsset','media67AliasAsset','nutellaAsset')]+[prev[k] for k in ('proposal','gate','approved','mediaRights','runtimeAsset')]:
            p=rec['path'];f=self.root/p;f.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(ROOT/p,f)
    def tearDown(self):self.tmp.cleanup()
    def write(self):self.path.write_text(json.dumps(self.l,ensure_ascii=False))
    def verify(self):return m.verify(self.root,self.path)
    def test_exact(self):
        result=self.verify();self.assertEqual(result['accepted'],len(self.l['rows']));self.assertEqual(result['verifiedNewMedia'],1)
    def test_old_asset_tamper(self):
        prev=json.loads((self.root/self.l['priorV34Ledger']['path']).read_text())
        with (self.root/prev['runtimeAsset']['path']).open('ab') as f:f.write(b'0')
        with self.assertRaisesRegex(ValueError,'file digest mismatch'):self.verify()
    def test_history_tamper(self):
        with (self.root/self.l['priorV34Ledger']['path']).open('a') as f:f.write(' ')
        with self.assertRaisesRegex(ValueError,'file digest mismatch'):self.verify()
    def test_approval_tamper(self):
        with (self.root/self.l['approved']['path']).open('a') as f:f.write(' ')
        with self.assertRaisesRegex(ValueError,'file digest mismatch'):self.verify()
    def test_source_scope_child(self):
        p=self.path.parent/self.l['registry']['path'];o=json.loads(p.read_text());o['sources'][0]['allowedPages'].append('https://t.me/s/')
        p.write_text(json.dumps(o,ensure_ascii=False));self.l['registry']['sha256']=m.sha(p);self.write()
        with self.assertRaisesRegex(ValueError,'non-exact source scope'):self.verify()
    def test_source_link_tamper(self):
        self.l['rows'][0]['sourceBriefIds'].pop();self.write()
        with self.assertRaisesRegex(ValueError,'exact source links mismatch'):self.verify()
    def test_fake_media_readiness_tamper(self):
        self.l['rows'][1]['mediaReady']=True;self.write()
        with self.assertRaisesRegex(ValueError,'falsely claims media'):self.verify()
    def test_runtime_tamper(self):
        self.l['rows'][1]['runtimeDigest']='0'*64;self.write()
        with self.assertRaisesRegex(ValueError,'runtime digest mismatch'):self.verify()
    def test_wrong_score(self):
        self.l['rows'][0]['weightedScore']=10;self.write()
        with self.assertRaisesRegex(ValueError,'decision mismatch'):self.verify()
    def test_new_video_tamper(self):
        with (self.root/self.l['nutellaAsset']['path']).open('ab') as f:f.write(b'0')
        with self.assertRaisesRegex(ValueError,'file digest mismatch'):self.verify()
    def test_media_count_inflation(self):
        self.l['mediaCounts']['underlyingOriginalNew']=2;self.write()
        with self.assertRaisesRegex(ValueError,'media count inflation'):self.verify()
    def test_old_counts(self):
        self.l['sourcePageCounts']['overlapPriorExact']=999;self.write()
        with self.assertRaisesRegex(ValueError,'source page counts mismatch'):self.verify()
if __name__=='__main__':unittest.main()
