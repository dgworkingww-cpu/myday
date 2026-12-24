import importlib.util,unittest, tempfile, shutil,json
from pathlib import Path
B=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('social',B/'scripts/check-tusnya-social46-49-source-links.py');mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
class Social46_49(unittest.TestCase):
 def test_exact_links(self):self.assertEqual(mod.verify()['accepted'],32)
 def test_tampered_frozen_payload(self):
  with tempfile.TemporaryDirectory() as d:
   p=Path(d)/'ledger';shutil.copytree(mod.BASE,p);f=p/'gate46.json';f.write_text(f.read_text()+' ')
   with self.assertRaisesRegex(ValueError,'hash mismatch'):mod.verify(base=p)
 def test_bad_runtime_context(self):
  with tempfile.TemporaryDirectory() as d:
   p=Path(d)/'ledger';shutil.copytree(mod.BASE,p);f=p/'runtime32.json';j=json.loads(f.read_text());j['rows'][0]['adult']=False;f.write_text(json.dumps(j))
   l=p/'ledger.json';q=json.loads(l.read_text());q['linked']['runtime32.json']['sha256']=mod.sha(f);l.write_text(json.dumps(q))
   with self.assertRaisesRegex(ValueError,'context mismatch'):mod.verify(base=p)
