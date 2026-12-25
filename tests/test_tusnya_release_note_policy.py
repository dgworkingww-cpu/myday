"""Release guard: isolated TUSNYA changes use their notice, never MYDAY broadcast."""
import pathlib
import subprocess
import tempfile
import unittest
import os
ROOT = pathlib.Path(__file__).resolve().parents[1]
SCRIPT = ROOT / "scripts/require-release-note.mjs"

class ReleaseNotePolicyTest(unittest.TestCase):
    def run_case(self, changes, note=True, note_text="# ТУСНЯ\n- Понятные короткие вопросы.\n"):
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp)
            def git(*args):
                return subprocess.check_output(["git", *args], cwd=root, text=True, stderr=subprocess.DEVNULL).strip()
            git("init", "-q")
            git("config", "user.email", "test@example.invalid")
            git("config", "user.name", "test")
            git("commit", "--allow-empty", "-qm", "base")
            base = git("rev-parse","HEAD")
            for file in changes:
                path = root / file
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text("changed\n")
            if note:
                path = root / "docs/releases/tusnya-2026-12-25-test-notice.md"
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text(note_text)
            git("add", ".")
            git("commit", "-qm", "candidate")
            head = git("rev-parse","HEAD")
            return subprocess.run(["node", str(SCRIPT)], cwd=root, env={**os.environ,"BASE_SHA":base,"HEAD_SHA":head}, capture_output=True, text=True)
    def test_isolated_tusnya_notice_passes(self):
        r=self.run_case(["frontend-next/src/games/Game.tsx","supabase/functions/myday-svoyak/engine.ts","supabase/functions/tusnya-hub/engine.ts"])
        self.assertEqual(r.returncode,0,r.stderr)
        self.assertIn("no MYDAY broadcast",r.stdout)
    def test_myday_mixed_runtime_fails(self):
        for file in ("frontend-next/src/App.tsx","supabase/functions/myday-bot/index.ts","supabase/migrations/20261225_change.sql"):
            r=self.run_case(["frontend-next/src/games/Game.tsx",file])
            self.assertNotEqual(r.returncode,0,file)
    def test_invalid_or_missing_note_fails(self):
        self.assertNotEqual(self.run_case(["frontend-next/src/games/Game.tsx"],note=False).returncode,0)
        self.assertNotEqual(self.run_case(["frontend-next/src/games/Game.tsx"],note_text="# Hi").returncode,0)
    def test_shared_non_tusnya_runtime_is_not_exempted(self):
        r=self.run_case(["supabase/functions/myday-svoyak/engine.ts","frontend-next/src/App.tsx"])
        self.assertNotEqual(r.returncode,0)
