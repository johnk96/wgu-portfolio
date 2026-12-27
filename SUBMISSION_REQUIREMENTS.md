# RGN1 Task 1: Portfolio Website — Submission Requirements

WGU Web Development Foundations (D276). Keep this file in the repo as a
working checklist. Do not include it in the submission zip.

## Required package

- [x] `resume.html`
- [x] `cover-letter.html`
- [x] `career-goals.html`
- [x] `style.css` (one external stylesheet linked to all three pages)
- [x] At least 1 image: `.png`, `.jpg`, `.jpeg`, or `.gif`
- [x] 1 audio file: `.mp3` or `.wav`
- [x] 1 video file: `.mp4`, `.webm`, or `.ogg`
- [x] Zip named `khalil_portfolio.zip`, files at the archive root
- [x] Entire archive under 200 MB; each file under 16 MB

No frameworks. No online media links: image, audio, and video files must be
local and referenced with relative URLs. Hyperlinks to websites (LinkedIn,
portfolio) are allowed.

## Rubric checklist

### A: Résumé — `resume.html`

- [x] `html`, `head`, `title`, `body`
- [x] `header`, `nav` (links to both other pages), `main`, `section`, `footer`, `article`
- [x] Three heading levels (`h1`, `h2`, `h3`)
- [x] `span`, paragraph, `br`, `hr`
- [x] `div` with `id="current-date"` populated by inline JavaScript
- [x] Hyperlink and unordered list
- [x] Table with `caption`, 4 columns, at least 3 data rows
- [x] `strong` and `em`
- [x] Inline JavaScript for the date and an inline `console.log` message

### B: Cover letter — `cover-letter.html`

- [x] `html`, `head`, `title`, `body`
- [x] `header`, `nav`, `main`, `section`, `footer`, `article`
- [x] `span`, paragraphs, `hr`, `strong`, `em`, `mark`

### C: Career goals — `career-goals.html`

- [x] `html`, `head`, `title`, `body`
- [x] `header`, `nav`, `main`, `footer`
- [x] Local image, local audio, local video (relative URLs)
- [x] Form with `action="https://wp.zybooks.com/form-viewer.php"`
- [x] First name, last name, company name
- [x] Email (`type="email"`) and phone (`type="tel"`)
- [x] Message (`textarea`)
- [x] Best contact time radios with display values `a.m.`, `p.m.`, `anytime`
- [x] Single select list with display options `phone`, `email`, `text`
- [x] Submit button (`type="submit"`)

### D: Stylesheet — `style.css`

- [x] Linked from all three pages
- [x] Element, class, id, descendant, pseudo-class, and universal selectors
- [x] `font`, `color`, `font-style`, `background-color`
- [x] `margin`, `padding`, `border`, `list-style`

### E: Sources

- [x] In-text citations and a reference list for any content that is quoted,
      paraphrased, summarized, or externally sourced (including stock media)
- [x] The site states that its written content and media are original work.
      No stock media or externally sourced passages are used.

### F: Professional communication

- [x] Written content has been checked for grammar, spelling, and placeholders.
- [ ] Manual step: run all written content through Grammarly for Education and
      resolve Correctness-category errors before submitting

## Content review

- [x] Replaced the placeholder monogram, audio, and video with original local media.
- [x] Replaced visible TODOs with content verified against the local resume PDF.
- [x] Added the verified Valencia College education entry.
- [x] Set the cover letter and career-goals target role to web developer.
- [ ] Manual step: review the résumé and media for personal accuracy before
      submitting. Replace the generated media with personal recordings or a
      photo if preferred.

## Final checks before zipping

- [x] Open all three pages in a browser and test every nav link
- [x] Confirm the current date appears on the résumé and the console message
      appears in DevTools
- [x] Confirm the form fields render and the action URL is exact
- [x] Confirm image, audio, and video all load from `media/`
- [x] Search the files for `[` and `TODO` to catch leftover placeholders
- [x] Run HTML validation and a local-media/rubric check
- [ ] Run Grammarly for Education and fix Correctness errors

## Zip and submit

From the repo root:

```sh
zip -r khalil_portfolio.zip resume.html cover-letter.html career-goals.html style.css script.js media
```

Then upload `khalil_portfolio.zip` to the WGU submission page, wait for the
similarity report, review it, and submit for evaluation.
