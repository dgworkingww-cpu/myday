import importlib.util
import json
from pathlib import Path
import tempfile
import unittest
import shutil
import hashlib

ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('iteration',ROOT/'scripts/check-tusnya-editorial-iteration.py')
module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
LEDGER=ROOT/'docs/editorial-sources/iterations/catalog40/ledger.json'

class IterationTests(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory()
        self.root=Path(self.temp.name)
        self.path=self.root/LEDGER.relative_to(ROOT)
        self.path.parent.mkdir(parents=True)
        self.ledger=json.loads(LEDGER.read_text())
        for key in ('gate','proposal','priorRegistry','priorRegistryFrozen','priorLinkage','approved'):
            p=Path(self.ledger[key]['path'])
            (self.root/p).parent.mkdir(parents=True,exist_ok=True)
            shutil.copyfile(ROOT/p,self.root/p)
        for key in ('registry','briefs'):
            shutil.copyfile(LEDGER.parent/self.ledger[key]['path'],self.path.parent/self.ledger[key]['path'])
        self.write()
    def tearDown(self): self.temp.cleanup()
    def write(self): self.path.write_text(json.dumps(self.ledger,ensure_ascii=False))
    def verify(self): return module.verify(self.root,self.path)
    def test_exact(self): self.assertEqual(self.verify()['releaseEligible'],10)
    def test_gate_tamper(self):
        with (self.root/self.ledger['gate']['path']).open('a') as f:f.write(' ')
        with self.assertRaisesRegex(ValueError,'digest mismatch'):self.verify()
    def test_wrong_payload(self):
        self.ledger['rows'][0]['payloadDigest']='0'*64;self.write()
        with self.assertRaisesRegex(ValueError,'candidate digest mismatch'):self.verify()
    def test_wrong_runtime_key(self):
        self.ledger['rows'][0]['runtimeKey']='wrong';self.write()
        with self.assertRaisesRegex(ValueError,'runtime prompt identity'):self.verify()
    def test_missing_source(self):
        self.ledger['rows'][0]['sourceBriefIds'].pop();self.write()
        with self.assertRaisesRegex(ValueError,'source URLs'):self.verify()
    def test_duplicate_row(self):
        self.ledger['rows'].append(self.ledger['rows'][0]);self.write()
        with self.assertRaisesRegex(ValueError,'duplicate ledger ID'):self.verify()
    def test_scope_extension_rejected(self):
        p=self.path.parent/self.ledger['registry']['path'];r=json.loads(p.read_text())
        r['sources'][0]['allowedPages'].append('https://www.tikwm.com/')
        p.write_text(json.dumps(r,ensure_ascii=False))
        self.ledger['registry']['sha256']=hashlib.sha256(p.read_bytes()).hexdigest();self.write()
        with self.assertRaisesRegex(ValueError,'not exact-page scoped'):self.verify()
    def test_prior_registry_frozen_tamper(self):
        with (self.root/self.ledger['priorRegistryFrozen']['path']).open('a') as f:f.write(' ')
        with self.assertRaisesRegex(ValueError,'digest mismatch'):self.verify()
    def test_prior_link_tamper(self):
        with (self.root/self.ledger['priorLinkage']['path']).open('a') as f:f.write(' ')
        with self.assertRaisesRegex(ValueError,'digest mismatch'):self.verify()
    def test_source_page_counts(self):
        self.ledger['sourcePageCounts']['exactUrlOverlap']=20;self.write()
        with self.assertRaisesRegex(ValueError,'source page counts'):self.verify()
    def test_decision_tamper(self):
        self.ledger['rows'][0]['weightedScore']=10;self.write()
        with self.assertRaisesRegex(ValueError,'decision mismatch'):self.verify()

if __name__=='__main__':unittest.main()
