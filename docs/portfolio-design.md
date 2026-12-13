# Handwritten universe prototype

The portfolio is a local React/Vite redesign. Existing agent server files and persona changes are separate from this UI work. Career content is sourced from the user-provided `AI_PM (4).pdf`; the PDF and its phone number are not distributed with the site.

## Experience

- `#/`: illustrated girl and cat, with the head as the sole homepage entrance into the mind. The cat is named 崽崽 / Jessica.
- `#/mind`: six illustrated regions, each with a deep link.
- `#/me`, `#/cat`: personal photo albums, with notes on the back.
- `#/life`: hobbies, with a hand-drawn world map marking the 16 countries confirmed by Angela. Wheel/pinch zoom from 1x to 5x, drag to pan, and reset to the whole world.
- `#/ideas`: local editable notes, grouped by AI, product, or anything.
- `#/work`: existing experience, education, papers, and evidence-based skills.
- `#/wonder`: a playable constellation sketch, with SVG export.
- `#/contact`: existing email, LinkedIn, and GitHub links.

Hash routes work with the repository's existing GitHub Pages base path. Camera transitions use CSS transforms and opacity; the motion control and the system reduced-motion setting disable them. Hidden scenes are inert, and the active heading receives focus after navigation.

The girl is an initial illustration, not a likeness traced from a photo. Ten unique personal photos supplied by Angela are included in `public/photos`, with album assignments and editable captions in `src/data/photos.ts`. The duplicate Christmas photo is included once. Photos display in black and white by default, with an explicit color toggle. The questions in the idea room are explicitly presented as starter prompts, not as Angela's stated opinions.

## Original handwriting

`public/handwriting/angela-hand.woff2` is made from the original vector outlines of Angela's two-page handwriting PDF. The regular font includes uppercase and lowercase English, digits, supplied punctuation, and the supplied Chinese characters. The original full Angela signature is also extracted as SVG. No third-party font is embedded.

The name is 陶心然. The cat's name is 崽崽.

To regenerate after revising the extraction boxes:

```sh
python3 -m pip install pymupdf fonttools brotli
python3 scripts/build-handwriting.py '/path/to/two-page-handwriting.pdf'
```

The script preserves pen outlines, converts cubic curves to TrueType quadratic curves, and normalizes Latin baselines. Chinese characters on the same source line retain their relative sizes. Typographic dashes use the original hyphen; quotes and ellipsis are composed from the handwritten apostrophe and period. Available characters are listed in `glyph-manifest.json`. A new PDF layout requires updating the measured glyph boxes in the script. The PDF is not copied into the public website.

Additional Chinese text needs additional handwritten characters to remain entirely personal. Unsupported characters use the system fallback. Percentages in the original career data are displayed with the word “percent,” since the supplied sheets do not include a percent sign.

## Local content editing

Photo previews are saved in IndexedDB (`angela-memories`) and notes in localStorage (`angela-ideas`). The interface explicitly states that these additions stay in the current browser and are not published or synchronized. Browser data removal also removes these drafts. This is a prototype editing affordance, not a deployed CMS.

For shared/public content, supply final photos and ideas and store curated assets/data with the site, or implement a separate authenticated publishing flow. Never imply that locally added photos are visible to other visitors.

## Validation

Run the existing TypeScript and Vite build checks. Browser review should cover the entrance, region navigation, return camera, keyboard focus, reduced motion, and narrow screens. Deployment uses the existing GitHub Pages workflow; Angela authorized publication.

The homepage girl follows the pointer, waves hello, and pets Jessica. Reduced motion disables automatic gesture animation. A white ringed Earth cursor is used across the desktop website.

## Career-first hierarchy

The mind map leads with a larger central work experience entrance. Ideas have secondary emphasis; personal photos, Jessica, hobbies, and wonder remain smaller illustrated discoveries around it. Career body text, dates, organizations, education, skills, and citations use the system sans-serif stack for legibility. Page headings and navigation retain Angela’s original handwriting. Percent signs now display directly in the readable career font.
