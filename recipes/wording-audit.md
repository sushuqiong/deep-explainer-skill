# Recipe: scientific wording audit only

1. Load [scientific-audit.md](../references/scientific-audit.md).
2. Walk the draft paragraph by paragraph; mark each item against the
   concept-confusion pairs and seven wording rules.
3. Produce a correction record with location, original wording, issue type and
   corrected wording.
4. If a DOCX already exists, rebuild it and re-run
   `scripts/verify_docx_batch.py`; an unrendered fix is not a fix.
5. State the scope: wording was checked, underlying source facts were not
   re-verified here.
