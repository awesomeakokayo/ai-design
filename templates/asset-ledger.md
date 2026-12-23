# Asset Ledger & Credits

Use for every project that includes sourced material: photos, illustrations, 3D models, HDRIs, textures, icons, fonts, audio, video, code, data, or anything else you did not make yourself. Fill a row **at download time**, not after launch. Copy the credits section into `CREDITS.md` and link it from the site/deliverable footer.

> A raw download is raw material, not a finished design. Every row should show how the asset was transformed and integrated.

## 1. Art-direction brief for assets

- **Signature idea / visual world:**
- **What must be bespoke** (brand mark, hero concept, key illustration, product proof):
- **What can be sourced** (supporting photography, 3D props, textures, HDRIs, icons, patterns, audio, primitives):

## 2. Ledger

| # | Asset file / title | Used where (page/section/component) | Source URL | Creator / owner | Licence + licence URL | Downloaded (date) | Attribution required? Exact credit | Modifications / transformation | Restrictions / status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | | | | |
| 2 | | | | | | | | | |
| 3 | | | | | | | | | |
| 4 | | | | | | | | | |

**Status values:** `cleared` · `needs credit` · `needs release` · `needs counsel` · `replaced` · `removed`.

## 3. Licence verification checklist (per asset)

- [ ] Exact item page checked (not only the site homepage); licence recorded at download time.
- [ ] Commercial use allowed? (Yes / No / Needs licence)
- [ ] Modification / derivative works allowed?
- [ ] Attribution required? Exact wording + link recorded.
- [ ] ShareAlike / non-commercial / no-derivatives / editorial-only restrictions checked.
- [ ] No-AI-training / no-scraping terms respected.
- [ ] Identifiable people, private property, trademarks, logos, characters, or artworks depicted — releases/permissions considered.
- [ ] Source is trustworthy (official/creator/marketplace, not a random re-upload).
- [ ] Licence page or receipt saved (path/URL).
- [ ] If uncertain: replaced with a clearer-licence asset, made bespoke, or escalated to counsel.

## 4. Transformation log (what makes it ours)

| Asset | Crop / aspect | Colour / grade / materials | Composite / scene | Typography / graphics overlay | Signature-device link | Final files (AVIF/WebP/GLB/etc.) |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

## 5. Credits file (copy to project `CREDITS.md`)

```markdown
# Credits & Licences

This project includes the following third-party assets. All other design, code, copy and imagery are original work unless noted.

## Photography & images

- **"[Title]"** by [Creator], [Source](URL) — licensed under [Licence + URL]. Changes: cropped, colour-graded, composited with brand graphics. Used on [page/section].
- **"[Title]"** by [Creator], [Source](URL) — [CC0 / Pexels License / Pixabay Content License / etc.]. Logged for provenance; attribution not required. Used on [page/section].

## 3D models, textures & HDRIs

- **"[Asset]"** by [Creator], [Source](URL) — licensed under [Licence + URL]. Changes: retopologised, re-textured, re-lit, combined in scene. Used on [page/section].

## Illustrations, icons & fonts

- **"[Illustration]"** by [Creator], [Source](URL) — [licence]. Changes: recoloured, recomposed. Used on [page/section].
- **[Icon library]** — [licence + URL]. Used as a base; custom icons and tokens by [project].
- **[Typeface]** by [Foundry/Designer] — [licence + URL]. Self-hosted subset; [modifications if any].

## Code & libraries

- **[Library]** — [licence + URL]. [How customised/wrapped].

## Data

- "[Dataset]" by [Publisher], [URL] — [licence]. Retrieved [date]. [Processing/annotations].

## Notes

- No asset is used to imply endorsement by a depicted person or brand.
- Editorial-only assets: [none / list and context].
- AI-assisted assets: [none / list tools, prompts, retouching and disclosure].
```

## 6. Pre-launch asset audit

- [ ] Every shipped third-party asset has a `cleared` / `needs credit` row and the required credit is live.
- [ ] `CREDITS.md` (or site credits page) is published/linked; attribution wording and links work.
- [ ] No orphan files with unknown provenance remain in the build or public assets folder.
- [ ] Replaced/removed assets marked in the ledger; masters kept outside the public build.
- [ ] Image formats/sizes, lazy-loading, alt text, 3D budgets/fallbacks, reduced-motion/accessibility checks passed.
- [ ] Asset ledger and credits handed off with the project.
