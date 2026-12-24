"""Frozen V32 source linkage must fail closed on changed evidence or runtime."""
from __future__ import annotations
import importlib.util
import json
import shutil
import tempfile
import unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('v32links',ROOT/'scripts/validate-v32-quality39-source-links.py')
v32=importlib.util.module_from_spec(spec);spec.loader.exec_module(v32)
class SourceLinkageTests(unittest.TestCase):
    def test_exact_frozen_release(self):
        result=v32.verify(ROOT/'docs')
        self.assertEqual((result['exactGateUrls'],result['supplementalUrls'],result['runtimeApprovedQuiz'],result['typedFallbacks'],result['reviewedNotIntegrated'],result['mediaReady']),(15,3,5,2,1,0))
        self.assertEqual(result['sourceReviewCounts'],{'text_checked':9,'metadata_checked':2,'lead_only':7})
    def test_exact_page_scope_rejects_children(self):
        source_dir=ROOT/'docs/editorial-sources'
        registry=json.loads((source_dir/'registry.json').read_text())
        linkage=json.loads((source_dir/'v32-quality39-source-linkage.json').read_text())
        records={r['id']:r for r in registry['sources'][17:]}
        self.assertEqual(len(records),18)
        for snapshot in linkage['sources']:
            with self.subTest(sourceId=snapshot['sourceId']):
                r=records[snapshot['sourceId']]
                self.assertTrue(v32.editorial.matches_source(snapshot['exactUrl'],r['allowedPages']))
                self.assertFalse(v32.editorial.matches_source(snapshot['canonicalAllowedPage']+'/unreviewed-child',r['allowedPages']))
    def test_fail_closed_on_mutation(self):
        for file in ('editorial-sources/registry.json','editorial-sources/registry-v32-frozen.json','editorial-sources/v32-quality39-source-linkage.json','tusnya-quality39-independent-gate.json','tusnya-quality39-approved.json','tusnya-quality39-typed-fallback-gate.json'):
            with self.subTest(file=file),tempfile.TemporaryDirectory() as td:
                p=Path(td)/'docs';(p/'editorial-sources').mkdir(parents=True)
                for n in ('registry.json','registry-v32-frozen.json','v32-quality39-source-linkage.json'):shutil.copyfile(ROOT/'docs/editorial-sources'/n,p/'editorial-sources'/n)
                for n in ('tusnya-quality39-independent-gate.json','tusnya-quality39-approved.json','tusnya-quality39-typed-fallback-gate.json'):shutil.copyfile(ROOT/'docs'/n,p/n)
                x=p/file;x.write_text(x.read_text()+'\n')
                with self.assertRaisesRegex(ValueError,'hash mismatch'):v32.verify(p)
if __name__=='__main__':unittest.main()
