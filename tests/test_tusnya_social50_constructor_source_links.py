import importlib.util,unittest,tempfile,shutil,json
from pathlib import Path
B=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('social',B/'scripts/check-tusnya-social50-constructor-source-links.py');mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
class Social50Constructor(unittest.TestCase):
 def test_exact_links(self):
  self.assertEqual(mod.verify()['integrated'],8)
  # Reconstruct a real archived + current supersession fixture, not a bypass of the link.
  with tempfile.TemporaryDirectory() as d:
   root=Path(d);rel=Path('docs/editorial-sources/iterations/social50-constructor');base=root/rel
   shutil.copytree(B/rel,base)
   h=mod.history
   for name in ['frontend-next/tests/editorial-v50.test.mjs',h['GATE'],*h['FILES']]:
    dest=root/name;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(B/name,dest)
   self.assertEqual(mod.verify(root=root,base=base)['integrated'],8)
   for name in [str(rel/'selector-original.test.mjs'),h['GATE'],*h['FILES'],'frontend-next/tests/editorial-v50.test.mjs']:
    with self.subTest(tamper=name):
     f=root/name;original=f.read_bytes();f.write_bytes(original+b'\n#tampered')
     try:
      with self.assertRaisesRegex(ValueError,'hash mismatch'):mod.verify(root=root,base=base)
     finally:f.write_bytes(original)
 def test_tampered_frozen_payload(self):
  with tempfile.TemporaryDirectory() as d:
   p=Path(d)/'ledger';shutil.copytree(mod.BASE,p);f=p/'gate13.json';f.write_text(f.read_text()+' ')
   with self.assertRaisesRegex(ValueError,'hash mismatch'):mod.verify(base=p)
 def test_held_is_not_integrated(self):
  with tempfile.TemporaryDirectory() as d:
   p=Path(d)/'ledger';shutil.copytree(mod.BASE,p);f=p/'ledger.json';j=json.loads(f.read_text());j['notIntegrated'][0]['disposition']='integrated_exact';f.write_text(json.dumps(j))
   with self.assertRaisesRegex(ValueError,'held scope mismatch'):mod.verify(base=p)
