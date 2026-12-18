# Journal posts (Stories Bar & Kitchen)

One file per post: `content/blog/<slug>.json`. Commit it to `main` and the `deploy` workflow builds the site and
publishes it (Hostinger serves the `hostinger` branch). No other file needs changing: the post page, the /blog list,
the sitemap and structured data all pick it up.

Copy an existing post and change:

- `slug` — must equal the file name (without `.json`); becomes `/blog/<slug>/`, or `/locations/<outlet>/blog/<slug>/` with `"outlet"`.
- `title`, `heroTitle` (short hero words), `description` (search snippet, ~155 characters).
- `datePublished` — `YYYY-MM-DD`. Newest posts show first.
- `image` (a file under `public/`) and `imageAlt`.
- `keywords` — a list of phrases.
- `sections` — each `{ "heading": "…", "paragraphs": ["…"], "list": ["…"] }` (`list` optional).
  A section may also have `"buttons": [{ "label": "Book a table", "url": "https://…" }]` (https only), shown side by side under its text.
  Bare web addresses in the text become links.

Optional `"outlet": "hsr-layout" | "nagarbhavi" | "rajajinagar"` — the post is about that outlet only (never a name-swapped copy of another post).

Facts are placeholders filled from `src/data/outlets.ts` at build time: `{{hsrPhone}}`, `{{hsrAddress}}`, `{{hsrHours}}`, and the same for `nagarbhavi` and `rajajinagar`.
A typo in a placeholder, a missing field or a slug/file mismatch fails the build, so a broken post never goes live.
