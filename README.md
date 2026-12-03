# @witara/brand

Shared brand pieces for the Witara sites (witara.site and the product sites),
as plain Astro components, CSS and TypeScript. It replaces the hand-copied
wordmark, footer signature, organization metadata and accessibility CSS that
each site used to carry.

It does **not** carry any product's identity. Palettes, typefaces and layout
stay in each site (ComdTeX chalk and slate, Lhassa obsidian, Alcaravan bone
and earth). The family is tied together by grammar: the "by Witara" lockup,
the footer line and the subdomain.

## What is inside

| Export | What it is |
|---|---|
| `@witara/brand/tokens.css` | Core tokens, prefixed `--witara-` (carbon, paper, accent, wordmark colors) |
| `@witara/brand/a11y.css` | `.sr-only` and `.skip-link` |
| `@witara/brand/WitaraMark.astro` | Wordmark as inline SVG painted with `currentColor` (`variant="light"` or `"dark"`) |
| `@witara/brand/ByWitara.astro` | Footer signature: wordmark link plus optional `Product vX.Y.Z · by Witara` |
| `@witara/brand/OrgJsonLd.astro` | Organization JSON-LD for the corporate site |
| `@witara/brand/SeoHead.astro` | Canonical, x-default hreflang, Open Graph and Twitter tags |
| `@witara/brand/SkipLink.astro` | Bilingual skip link |
| `@witara/brand/Bi.astro` | Renders es and en copy, CSS shows the active one |
| `@witara/brand` | `WITARA` constants, `organizationJsonLd()`, `partOfWitara()`, `langInitScript(key)` |
| `@witara/brand/assets/*` | Wordmark SVG files (`wordmark-light.svg`, `wordmark-dark.svg`) |

## Use

```astro
---
import ByWitara from '@witara/brand/ByWitara.astro'
import '@witara/brand/tokens.css'
---
<footer>
  <ByWitara product="Lhassa" version="0.4.0" />
</footer>
```

Size and opacity of the mark are CSS variables on the footer or any ancestor:

```css
footer { --witara-mark-height: 22px; --witara-mark-opacity: 0.75; }
```

In a product's JSON-LD:

```ts
import { partOfWitara } from '@witara/brand'
const jsonLd = { '@type': 'SoftwareApplication', name: 'Lhassa', isPartOf: partOfWitara() }
```

## Install

Pin a tag from the public repository:

```json
"@witara/brand": "github:Sadriica/witara-brand#v0.1.0"
```

The package ships source (`.astro`, `.ts`, `.css`) and relies on the consuming
Astro build to compile it. Requires Astro 5 or later.

## Versioning

Semver, tagged `vX.Y.Z`. Sites pin a tag and upgrade on purpose. Breaking
changes to a component's props or to a token name bump the major version.

## License

Code is MIT, see `LICENSE`. The Witara name and wordmark are trademarks of
Witara: the license covers the code, not a right to use the marks to imply
affiliation.

## Trademark

The code is MIT licensed. The Witara name and the wordmark in `assets/` are not licensed for use by others; see `LICENSE`.
