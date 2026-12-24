import importlib.util,json,shutil,tempfile,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('catalog41',ROOT/'scripts/check-tusnya-catalog41-source-links.py')
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class Catalog41Tests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.root=Path(self.tmp.name);self.path=self.root/m.DEFAULT.relative_to(ROOT)
        shutil.copytree(m.DEFAULT.parent,self.path.parent)
        self.l=json.loads(self.path.read_text())
        for key in ('proposal','gate','approved','mediaRights','runtimeAsset','priorV32Registry','priorV32Frozen','priorV32Linkage','priorV33Registry','priorV33Ledger'):
            p=self.l[key]['path'];f=self.root/p;f.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(ROOT/p,f)
    def tearDown(self):self.tmp.cleanup()
    def write(self):self.path.write_text(json.dumps(self.l,ensure_ascii=False))
    def verify(self):return m.verify(self.root,self.path)
    def test_exact(self):self.assertEqual(self.verify()['verifiedPhoto'],1)
    def test_photo_byte_tamper(self):
        with (self.root/self.l['runtimeAsset']['path']).open('ab') as f:f.write(b'0')
        with self.assertRaisesRegex(ValueError,'file digest mismatch'):self.verify()
    def test_history_tamper(self):
        with (self.root/self.l['priorV33Ledger']['path']).open('a') as f:f.write(' ')
        with self.assertRaisesRegex(ValueError,'file digest mismatch'):self.verify()
    def test_approval_tamper(self):
        with (self.root/self.l['approved']['path']).open('a') as f:f.write(' ')
        with self.assertRaisesRegex(ValueError,'file digest mismatch'):self.verify()
    def test_source_scope_child(self):
        p=self.path.parent/self.l['registry']['path'];o=json.loads(p.read_text());o['sources'][5]['allowedPages'].append('https://srsly.ru/')
        p.write_text(json.dumps(o,ensure_ascii=False));self.l['registry']['sha256']=m.sha(p);self.write()
        with self.assertRaisesRegex(ValueError,'non-exact source scope'):self.verify()
    def test_source_link_tamper(self):
        self.l['rows'][0]['sourceBriefIds'].pop();self.write()
        with self.assertRaisesRegex(ValueError,'exact source links mismatch'):self.verify()
    def test_photo_readiness_tamper(self):
        self.l['rows'][1]['mediaReady']=False;self.write()
        with self.assertRaisesRegex(ValueError,'media readiness mismatch'):self.verify()
    def test_runtime_tamper(self):
        self.l['rows'][1]['runtimeDigest']='0'*64;self.write()
        with self.assertRaisesRegex(ValueError,'runtime digest mismatch'):self.verify()
    def test_wrong_score(self):
        self.l['rows'][0]['weightedScore']=10;self.write()
        with self.assertRaisesRegex(ValueError,'decision mismatch'):self.verify()
    def test_old_counts(self):
        self.l['sourcePageCounts']['overlapPriorExact']=27;self.write()
        with self.assertRaisesRegex(ValueError,'source page counts mismatch'):self.verify()
if __name__=='__main__':unittest.main()
