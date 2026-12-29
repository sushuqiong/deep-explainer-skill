"""Deterministic package validation: frontmatter, links, references, cases."""
from __future__ import annotations
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def read(p): return open(os.path.join(ROOT, p), encoding="utf-8").read()

def main():
    errs = []
    sk = read("SKILL.md")
    m = re.match(r"^---\n(.*?)\n---\n", sk, re.S)
    if not m: errs.append("SKILL.md: missing frontmatter")
    else:
        fm = m.group(1)
        for key in ("name:", "description:"):
            if key not in fm: errs.append("SKILL.md frontmatter: missing " + key)
        if "name: deep-explainer-skill" not in fm: errs.append("frontmatter name mismatch")
    for p in ["agents/openai.yaml", "README.md", "README.en.md", "LICENSE",
              "SECURITY.md", "CHANGELOG.md", "CONTRIBUTING.md",
              "assets/repo-cover.svg", "docs/index.html", "docs/en.html",
              "docs/assets/styles.css", "docs/assets/app.js",
              ".github/workflows/validate.yml", "evals/cases.json", "evals/rubric.md"]:
        if not os.path.exists(os.path.join(ROOT, p)): errs.append("missing file: " + p)
    for base in ["SKILL.md"] + [os.path.join(d, f) for d in ("references", "recipes")
                                for f in os.listdir(os.path.join(ROOT, d)) if f.endswith(".md")]:
        for rel in re.findall(r"\]\(([^)#]+\.md)\)", read(base)):
            if rel.startswith("http"): continue
            target = os.path.normpath(os.path.join(os.path.dirname(base), rel))
            if not os.path.exists(os.path.join(ROOT, target)):
                errs.append("broken link in %s -> %s" % (base, rel))
    cases = json.load(open(os.path.join(ROOT, "evals/cases.json"), encoding="utf-8"))
    if not isinstance(cases, list) or len(cases) < 8: errs.append("evals/cases.json: too few cases")
    ids = [c.get("id") for c in cases]
    if len(set(ids)) != len(ids): errs.append("evals/cases.json: duplicate ids")
    articles = sorted(f for f in os.listdir(os.path.join(ROOT, "examples/articles")) if f.endswith(".md"))
    thumbs = sorted(f for f in os.listdir(os.path.join(ROOT, "assets/cases")) if f.endswith(".png"))
    if len(articles) != 8: errs.append("examples: expected 8 articles, got %d" % len(articles))
    if len(thumbs) != 8: errs.append("assets/cases: expected 8 thumbnails, got %d" % len(thumbs))
    # deliberate non-overlap check
    for term in ["seven-step writing workflow defined here", "workbench lanes", "privacy-review protocol"]:
        if term in sk: errs.append("SKILL.md repeats general writing skill: " + term)
    print("PACKAGE_CHECKS", "articles", len(articles), "thumbs", len(thumbs), "cases", len(cases))
    print("ERRORS", len(errs))
    for e in errs: print("  ", e)
    return 1 if errs else 0

if __name__ == "__main__":
    sys.exit(main())
