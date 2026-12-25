import importlib.util,pathlib,tempfile,shutil,unittest
ROOT=pathlib.Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('verifier',ROOT/'scripts/check-tusnya-v37-social-recovery.py');mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
class TestV37Social(unittest.TestCase):
 def test_exact(self):self.assertEqual(mod.verify(ROOT)['exact14'],14)
 def test_tamper(self):
  with tempfile.TemporaryDirectory() as td:
   tmp=pathlib.Path(td)
   rel='docs/editorial-sources/iterations/v37-social-recovery';shutil.copytree(ROOT/rel,tmp/rel)
   m=tmp/'frontend-next/src/games/editorial-topics-v37-social.ts';m.parent.mkdir(parents=True);shutil.copyfile(ROOT/'frontend-next/src/games/editorial-topics-v37-social.ts',m)
   f=tmp/rel/'accepted-only.json';f.write_text(f.read_text()+' ')
   with self.assertRaises(AssertionError):mod.verify(tmp)
