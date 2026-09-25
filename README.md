# KDP Coloring Book Creator

A browser-based AI-assisted workflow for planning and exporting coloring books for Amazon KDP. It combines an automation interface, agent/subagent task planning, and manual human review before export.

## Features

- Book setup for title, audience, theme, trim size, page count, bleed, and production notes.
- AI instruction panel for prompt automation and originality/safety constraints.
- Creator agents for market research, prompt engineering, originality checks, layout, and human approval.
- Editable page prompts with status tracking.
- Exports:
  - PDF via the browser print dialog for fixed-layout interiors.
  - JSON production plan for automation pipelines.
  - SVG sample coloring page for vector-friendly workflows.

## Amazon KDP notes used by the app

Always verify requirements in KDP before uploading, because Amazon can change its rules. Current official KDP guidance says:

- Print manuscripts with bleed must be uploaded as PDF.
- No-bleed print manuscripts can be uploaded as PDF, DOC, DOCX, RTF, HTML, or TXT, though fixed artwork books are safest as PDFs.
- Paperback covers should be prepared as print-ready PDFs; KDP cover templates can be downloaded as PNG or PDF.
- KDP requires publishers to disclose AI-generated text, images, or translations when AI-generated content remains in a new or republished book.

Official references:

- https://kdp.amazon.com/help/topic/G202145060
- https://kdp.amazon.com/help/topic/G201953020
- https://kdp.amazon.com/help/topic/G200672390
- https://kdp.amazon.com/help/topic/GVBQ3CMEQW3W2VL6

## Development

```bash
npm test
npm start
```
