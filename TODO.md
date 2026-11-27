# TODO — placeholders to fill

Under `npm start` every open item below shows on the site as an amber `[...]` tag until you fill it in.
The production build (`npm run build`, what gets deployed) leaves unfilled items out.
All of them live in **`src/app/data/portfolio.data.ts`**. Replace `todo('...')` with the real value.

## Links
- [x] **GitHub URL**: `links.github.href` (also added to JSON-LD `sameAs` automatically)
- [x] **Resume PDF link**: `links.resume.href` (Google Drive link). Tip: drop the PDF in `public/` (e.g. `public/Mohamed_Musaraf_T_Resume.pdf`) and set the href to `'Mohamed_Musaraf_T_Resume.pdf'`.
- [x] ~~**IJSREM paper link**~~: removed, the project card has no link.

## Photo
- [x] **Your photo**: `public/images/musaraf-profile.jpg` (960×1280 JPEG, cropped to 6:7 in the About section).

## Case studies: "Problem:" lines
- [x] **Case 1, Work Permit Platform**: who used it, and what was broken or slow before?
- [x] **Case 2, Form Engine**: why was a configurable engine needed?
- [x] **Case 3, 3D Safety Training**: how was training done before?

## Case studies: real screenshots
The three product visuals are HTML/CSS mockups captioned "Illustrative mockup — real screenshot coming".
- [ ] Case 1 screenshot: set `screenshot: 'images/permits.webp'` and `screenshotAlt`
- [ ] Case 2 screenshot: set `screenshot` and `screenshotAlt`
- [ ] Case 3 screenshot: set `screenshot` and `screenshotAlt`

(Check you are allowed to show client work, and blur client names or data if needed.)

## More projects
- [ ] **Offline-first mobile apps**: team size you led (`work.more[1].note`)
- [ ] **Healthcare RBAC portal**: project name (`work.more[2].title`)

## SEO (not visible on the page, but needed for good link previews)
- [ ] **Public site URL**: `seo.siteUrl` (enables canonical link, `og:url` and JSON-LD `url`). Note: the nav shows "musaraf.dev". Only keep that if you own the domain.
- [ ] **Social preview image**: a 1200×630 PNG/JPG in `public/`. Set `seo.ogImage` to its **absolute** URL (enables `og:image` and a large Twitter card).
