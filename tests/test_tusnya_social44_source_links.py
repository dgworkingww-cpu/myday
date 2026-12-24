import importlib.util,json,hashlib,shutil,tempfile,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('social',ROOT/'scripts/check-tusnya-social44-source-links.py')
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class Social44Tests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.root=Path(self.tmp.name);self.path=self.root/m.DEFAULT.relative_to(ROOT)
        shutil.copytree(m.DEFAULT.parent,self.path.parent)
        self.l=json.loads(self.path.read_text())
        p=self.l['selectorTest']['path'];f=self.root/p;f.parent.mkdir(parents=True);shutil.copyfile(ROOT/p,f)
        # The production verifier checks an immutable historical snapshot after current selector edits.
        p=Path('docs/editorial-sources/iterations/party20/historical-selectors/editorial-v44.test.mjs');f=self.root/p;f.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(ROOT/p,f)
    def tearDown(self):self.tmp.cleanup()
    def write(self):self.path.write_text(json.dumps(self.l,ensure_ascii=False))
    def verify(self):return m.verify(self.root,self.path)
    def test_exact(self):self.assertEqual(self.verify()['runtime'],21)
    def test_url_child_rejected(self):
        p=self.path.parent/self.l['sourceFile']['path'];o=json.loads(p.read_text());o['sources'][0]['exactUrl']+='/child'
        p.write_text(json.dumps(o,ensure_ascii=False));self.l['sourceFile']['sha256']=m.sha(p);self.write()
        with self.assertRaisesRegex(ValueError,'exact source URL'):self.verify()
    def test_hash_mutation(self):
        with (self.path.parent/self.l['acceptedFile']['path']).open('a') as f:f.write(' ')
        with self.assertRaisesRegex(ValueError,'hash mismatch'):self.verify()
    def test_fake_media(self):
        p=self.path.parent/self.l['sourceFile']['path'];o=json.loads(p.read_text());o['sources'][0]['originalMediaSeen']=True
        p.write_text(json.dumps(o,ensure_ascii=False));self.l['sourceFile']['sha256']=m.sha(p);self.write()
        with self.assertRaisesRegex(ValueError,'false source/media claim'):self.verify()
    def test_changed_age(self):
        self.l['rows'][0]['adult']=True;self.write()
        with self.assertRaisesRegex(ValueError,'category/age mismatch'):self.verify()
    def test_duplicated_link(self):
        self.l['rows'][1]=self.l['rows'][0];self.write()
        with self.assertRaisesRegex(ValueError,'duplicate ledger row'):self.verify()
    def test_runtime_digest_changed(self):
        self.l['rows'][0]['runtimePromptDigest']='0'*64;self.write()
        with self.assertRaisesRegex(ValueError,'runtime prompt digest mismatch'):self.verify()
    def test_wrong_gate(self):
        self.l['rows'][0]['weightedScore']=10;self.write()
        with self.assertRaisesRegex(ValueError,'editorial gate mismatch'):self.verify()
if __name__=='__main__':unittest.main()
