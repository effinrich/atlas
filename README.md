# @effinrich/atlas

One file of measured facts about the things Rich Tillman builds, so every surface can fetch
the same numbers instead of each one carrying its own copy.

## Why it exists

Five surfaces describe the same work: the resume family, the site, the portfolio page, the npm
package READMEs, and the GitHub repo descriptions. Every one of them used to hardcode its own
copy of the numbers, so they drifted. On 2 Dec 2026 the published README said 8 page blocks
while the package shipped 10, the portfolio page still linked a dead Vercel deploy, and the
resume called a project open-source when it has no repo at all. One source of truth and a drift
check closes that class of problem for good.

## What is in it

`atlas.json` holds:

- `measures`: every number, each with a `measuredAt` date and a `source`, so no figure can be
  quoted without its provenance. That covers the npm counts, the ForgeKit UI catalog, the
  portfolio kit behind the live Storybook, and the historical delivery numbers.
- `packages`: the published npm set, with versions, licenses and download counts.
- `repos`, `sites`, `skills`: the rest of the surface.
- `claims`: the wording rules for anything NDA-bound.

## How to consume it

Build time, in any Node project:

```bash
npm i @effinrich/atlas
```

```js
import atlas from "@effinrich/atlas"

console.log(atlas.measures.forgekitUiPageBlocks.value) // 10
```

Runtime, from anything that can fetch a URL:

```
https://unpkg.com/@effinrich/atlas@1.0.0/atlas.json
```

Pin the version. An unpinned URL means a consumer can silently change its numbers on a day it
did not rebuild, which is exactly the drift this exists to remove.

Without npm:

```
https://raw.githubusercontent.com/effinrich/atlas/main/atlas.json
```

## How to change a number

1. Measure it. Never type a number from memory.
2. Update `atlas.json`, with the new `measuredAt` and `source`.
3. Bump `atlasVersion`, and `version` in `package.json` to match.
4. `npm run generate` to refresh `dist/`.
5. `npm publish`.
6. `npm run check` to see which consumers have not moved yet.
7. `npm run sync -- <path to the consumer file>` to write the new blocks into it, then commit
   the consumer.

## The drift check

`npm run check` fetches every consumer surface and compares it against what the generator
produces, block by block. It exits non-zero when a surface was edited by hand, when the atlas
moved on without it, or when a consumer carries a block the generator does not know about.

## The blocks

A consumer carries the generated facts between markers:

```html
<!-- atlas:begin forgekit-ui.summary -->
<p class="sum">...</p>
<!-- atlas:end forgekit-ui.summary -->
```

`npm run generate` writes one block per fact into `dist/`, `npm run sync` writes those blocks
into a consumer file, and `npm run check` compares them. A number that is not inside a block is
a number nobody checks, so it is a number that will drift. The portfolio page carries 13 of them:
the component counts, the version, the Storybook figures, and the delivery numbers in the
history table.

`npm run sync` only rewrites what sits between the markers. A block the consumer does not have
markers for is reported and left alone, so a restructured page is a human decision rather than a
silent rewrite.

## Rules

- Every number carries a date and a source.
- A consumer never writes a number of its own. It reads one.
- An unknown is an unknown. It does not get a number.
- Nothing NDA-bound is named here, or anywhere it is published.