# Handoff — Madhavkrishnan K S portfolio

Paste this file into Antigravity as the brief. It describes the site as built, so an agent can change it without breaking it.

## What this is

A static single-page portfolio for K.S. Madhavkrishnan, an electronics engineering undergraduate in Chennai, applying for hardware and embedded internships. No framework, no build step, no server. Open `index.html` and it runs.

Eleven projects, five analog circuit papers, seven hackathon decks, three dev boards. Each project opens a full case study in an overlay driven by CSS `:target` — no routing, no JavaScript needed to read anything.

## Files

```
index.html      the whole page — static, generated once, now hand-editable
styles.css      all styling, both themes, fonts embedded as base64 at the top
main.js         ~40 lines: theme persistence, the challenge form's mailto, scroll lock
assets/img/     74 webp + png images
assets/decks/   15 PDFs — decks, papers, reports
assets/video/   elderzapp.mp4
resume.pdf
```

There is no generator in this folder. `index.html` is the source of truth. Edit it directly.

## Design system — do not drift

- Ground `#f7f6f3`, ink `#111110`, muted `#6a615d`, panel `#eeeae3`, accent `#1d4ed8`.
- Dark mode overrides the same variables under `html:has(#theme:checked)`.
- Type: **Instrument Sans** for everything, **JetBrains Mono** for figures, labels, part numbers and file names. Two faces, never a third.
- Numbers are tabular and set in mono. Every claim that has a number shows the number.
- Section headings: sentence case, `clamp(22px,2.2vw,30px)`, weight 500. No uppercase, no letter-spaced eyebrows, no index numbers in headings.
- Hairlines only as section separators and table rows. No card borders, no shadows at rest, no gradients, no icons anywhere.
- One radius in the whole design: 4px, on buttons.
- Cobalt is reserved for clickable things — the Résumé button, the email, file links. Metadata (PS codes, team names, board statuses) is grey.

## Hard content rules

1. **Never invent a number, date, award, teammate or claim.** Every figure traces to a PDF in `assets/decks/` or to the project text. If a fact is missing, leave it out.
2. **No header, no nav bar, no footer.** Removed deliberately. Navigation is: the three buttons under the name, the "All work" link inside each case study, and the browser back button.
3. **The page must read with JavaScript off.** All content is static HTML. JS only persists the theme, opens the mailto, and locks scroll behind an overlay.
4. **Teammates are named exactly as they appear on the decks**: Team Kestrel (127602) for the three SIH problem statements; Pranaav P, Adhithiya J, Harish Pranav P G for the 5G deck; R S Srihari and Vrithik R for ABFY; Team GridNexus for Fastathon; Team Unfazed for GlyphGuru.
5. Do not re-add: the PCB design workshop, "Schematic capture" or "PCB layout" skills, a "looking for an internship" headline, or a footer.

## The touch switch

Top right: `assets/img/switch.png`, the owner's own two-transistor schematic at 150px, with an invisible `<label class="probe">` over the two touch pads. Only the pads are clickable. The caption under it swaps text by theme — "touch the probes for dark" in light mode, "for light" in dark. It drives the `#theme` checkbox, which drives `html:has(#theme:checked)`. Keep that chain intact.

## The challenge section

`<details class="chal-d">` at the end of the page. Collapsed it shows one line, "Challenge Madhav", and nothing else — the heading "Test me on this", the four topics and the form appear only when opened. The form has three fields (question, name, how to reach you) and builds a `mailto:` in `main.js` using `data-mail` on the form.

## Closing block

After the challenge: a rule, one sentence, the email at 42px in cobalt, then Résumé · GitHub, then the colophon. Nothing after it. No back-to-top, no availability line, no social icons — all deliberately excluded.

## Common tasks

**Change a project** — edit its `<article class="row">` in the index (title, summary, two figures) and its `<section class="case" id="case-slug">` further down (lede, stats, role/approach/result, decisions, challenges, bench table, gallery).

**Add a photograph** — drop a webp in `assets/img/`, add a `<figure>` inside that case study's `.gal` with an `<img>` and a `<figcaption>` carrying an artifact label and a caption.

**Attach a document** — put the PDF in `assets/decks/`, add an `<a class="file">` inside that case's `.files` block.

**Add a paper** — copy a `<a class="paper">` row in the Analog papers section: number, title, one-line summary, page count, PDF href.

**Change colours or type** — edit the `:root` block at the top of `styles.css` only. Both themes read from those variables.

## Deliberately missing

- No embedded PDF viewer — decks open in a new tab, because in-page PDF frames are broken on Android and iOS.
- No WhatsApp field, no file upload — the form opens the visitor's mail app; files cannot travel that way.
- No certificate wall. One certificate image is linked from the assistive-keyboard case study.
- No toolkit proficiency ratings worth keeping — they are the weakest content on the page and are the first thing to cut if asked to tighten it.
