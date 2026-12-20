# Design system

Two layers. The **base** is shared by every project. A **brand** sits on top of it and changes the look.

| Folder | What is in it |
|--------|---------------|
| `base` | `BASE.md` (the rules), `tokens.css` (spacing, corners, timing, shadows), `website.css` (website sections), icons |
| `brands/em-tee` | `BRAND.md`, `brand.css`, logo, illustrations, `website` with the words and pictures of its site, and `applications` with the brand mockups |
| `brands/_starter` | A plain grey brand to copy for a client |
| `built` | For each brand: the rules, a component preview, a website home page and a case study |
| `preview` | The pages the brands share |

## Start a client project

1. Copy `brands/_starter` and name the copy after the client, for example `brands/client-name`
2. Change the first line of its `BRAND.md` to `# Client Name Brand`
3. Put the client's colors and fonts in its `brand.css`, and fill in the rest of `BRAND.md`
4. In a terminal, in this folder, run `python3 build.py client-name`. It stops and tells you if a color is missing or too faint to read
5. Give `built/client-name-DESIGN.md` to whoever, or whatever, is building the project. On websites and apps, also use `base/tokens.css` and the client's `brand.css`, in that order

Claude can do all five steps. Ask for "a new brand on my base" and give it the client's colors, fonts and logo.

## Make a website

`built/<brand>-website.html` and `built/<brand>-case-study.html` show every website section. Square brackets mark what to fill in. To replace a part for one brand, add a file with that part's name to `brands/<brand>/website`, for example `site-hero.html`. An empty file removes the part. A brand's `header.js`, in `preview` or `website`, runs on every page; em-tee's plays its logo once per visit.

Add `site.json` (address, title, description, and a description of the system) there too, and the build also makes `built/<brand>-site`: a folder ready to put online. The design system is its first page, the website is at `/services` and the case study at `/case-study`. em-tee's own site is made this way.

## Brand mockups

`brands/em-tee/applications/mockups.js` draws em-tee on banners, signs, stationery, clothing and devices, from the real logo files and colors. Build em-tee first (the tablet shows the live site), then run `node em-tee-design-system/brands/em-tee/applications/mockups.js` from the repo root. It saves the pictures for the portfolio's em-tee tab and writes `built/em-tee-mockups.html` to see them all on one page.

## Change something

- **For every project:** edit the base
- **For one brand:** edit that brand
- Then build again. Never edit the files in `built`, because the next build replaces them

`tokens.css` and `brand.css` hold the values only. `website.css` covers the website sections. App components in code, and a Figma library, are not part of this yet.
