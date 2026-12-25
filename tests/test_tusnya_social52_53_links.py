import importlib.util,json,pathlib,tempfile,shutil,unittest
ROOT=pathlib.Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('verifier',ROOT/'scripts/check-tusnya-social52-53-source-links.py');mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
class TestLinks(unittest.TestCase):
 def test_exact(self):self.assertEqual(mod.verify(ROOT)['exactIntegrated'],16)
 def test_tamper(self):
  with tempfile.TemporaryDirectory() as td:
   tmp=pathlib.Path(td)
   rel='docs/editorial-sources/iterations/social52-53';shutil.copytree(ROOT/rel,tmp/rel)
   h=mod.history
   for name in ['frontend-next/tests/editorial-v53.test.mjs',h['GATE'],*h['FILES']]:
    dest=tmp/name;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(ROOT/name,dest)
   self.assertEqual(mod.verify(tmp)['exactIntegrated'],16)
   for name in [rel+'/selector-original.test.mjs',h['GATE'],*h['FILES'],'frontend-next/tests/editorial-v53.test.mjs']:
    with self.subTest(tamper=name):
     f=tmp/name;original=f.read_bytes();f.write_bytes(original+b'\n#tampered')
     try:
      with self.assertRaisesRegex(ValueError,'hash mismatch'):mod.verify(tmp)
     finally:f.write_bytes(original)
   f=tmp/rel/'gate53.json';f.write_text(f.read_text()+' ')
   with self.assertRaises(AssertionError):mod.verify(tmp)
