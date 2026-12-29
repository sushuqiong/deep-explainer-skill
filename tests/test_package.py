import os, subprocess, sys, unittest
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))

class PackageTest(unittest.TestCase):
    def test_validate_package(self):
        r = subprocess.run([sys.executable, os.path.join(ROOT, "scripts/validate_package.py")],
                           capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)

    def test_check_figures_on_delivered_thumbnails(self):
        r = subprocess.run([sys.executable, os.path.join(ROOT, "scripts/check_figures.py"),
                            "--dir", os.path.join(ROOT, "assets/cases")],
                           capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        self.assertIn("TOTAL_ISSUES 0", r.stdout)

    def test_layout_overlap_check(self):
        from check_figures import check_layout
        self.assertEqual(check_layout([{"file": "a", "boxes": [[0.1, 0.3, 0.1, 0.2],
                                                               [0.5, 0.7, 0.5, 0.6]]}]), [])
        self.assertTrue(check_layout([{"file": "a", "boxes": [[0.1, 0.6, 0.1, 0.5],
                                                               [0.3, 0.8, 0.2, 0.6]]}]))

    def test_skill_frontmatter_light(self):
        with open(os.path.join(ROOT, "SKILL.md"), encoding="utf-8") as f:
            text = f.read()
        self.assertLess(len(text), 9000, "SKILL.md should stay light; details belong in references")

if __name__ == "__main__":
    unittest.main()
