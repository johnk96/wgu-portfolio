# RGN1 Task 1: Portfolio Website — Submission Requirements

WGU Web Development Foundations (D276). Keep this file in the repo as a
working checklist. Do not include it in the submission zip.

## Required package

- [ ] `resume.html`
- [ ] `cover-letter.html`
- [ ] `career-goals.html`
- [ ] `style.css` (one external stylesheet linked to all three pages)
- [ ] At least 1 image: `.png`, `.jpg`, `.jpeg`, or `.gif`
- [ ] 1 audio file: `.mp3` or `.wav`
- [ ] 1 video file: `.mp4`, `.webm`, or `.ogg`
- [ ] Zip named `khalil_portfolio.zip`, files at the archive root
- [ ] Entire archive under 200 MB; each file under 16 MB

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

- [ ] In-text citations and a reference list for any content that is quoted,
      paraphrased, summarized, or externally sourced (including stock media)
- [ ] If every word and media file is original, remove the placeholder
      references section

### F: Professional communication

- [ ] Run all written content through Grammarly for Education and resolve
      Correctness-category errors before submitting

## Remaining content tasks

- [ ] Replace `media/headshot.png` with your professional photo
- [ ] Replace `media/intro.mp3` with your own audio introduction
- [ ] Replace `media/intro.mp4` with your own video introduction
- [ ] Fill the `TODO(you)` bullets in `resume.html` (Program Manager I result,
      Process Lead result, iKemo work, iFixNSell work)
- [ ] Confirm institution name and third education entry in `resume.html`
- [ ] Set target job title(s) in `career-goals.html` and `cover-letter.html`
- [ ] Set the target company in `cover-letter.html`
- [ ] Decide whether the references section is needed; remove it if all
      content is original

## Final checks before zipping

- [ ] Open all three pages in a browser and test every nav link
- [ ] Confirm the current date appears on the résumé and the console message
      appears in DevTools
- [ ] Confirm the form fields render and the action URL is exact
- [ ] Confirm image, audio, and video all load from `media/`
- [ ] Search the files for `[` and `TODO` to catch leftover placeholders
- [ ] Run Grammarly for Education and fix Correctness errors

## Zip and submit

From the repo root:

```sh
zip -r khalil_portfolio.zip resume.html cover-letter.html career-goals.html style.css script.js media
```

Then upload `khalil_portfolio.zip` to the WGU submission page, wait for the
similarity report, review it, and submit for evaluation.
