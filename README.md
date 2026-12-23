# lume-designs

Throwaway designs that guide the pages of lume's apps. Nothing here is part of a product: no app
imports it, and it is never tested, deployed or released. It is published only as a private page, to
review the designs.

| Folder | Holds |
|---|---|
| `src/console/` | Console's pages, their text in both languages, and their fake data |
| `src/cellar/` | lume-cellar's pages and their text, on Console's fake wines |
| `src/viewer/` | The page that shows each page in each state, language and size |
| `src/components/ui/` | shadcn/ui's components, as shadcn adds them |
| `brand/` | Canja's logo, icon, brand rules and design canvas; kept, not throwaway |

`pnpm dev` runs it; `pnpm page` builds `dist/page.html`, the page published for review.

## Setup

After cloning, run `git config core.hooksPath .githooks` once, so commitlint checks every commit
message. The `commit-msg` hook runs it through `npx`, so it needs Node. `pnpm install` takes
`@cantilevr/lume-tokens` from GitHub Packages, so your `~/.npmrc` needs a token with `read:packages`
for `npm.pkg.github.com`.

## Renovate

Renovate reads our `@cantilevr` packages from GitHub Packages with `PACKAGES_READ_TOKEN`, an org secret
in Mend's developer portal holding a `read:packages` token, named in `renovate.json`'s `hostRules`. A
new version of one of them gets a pull request of its own as soon as Renovate sees it, outside the
weekly group of minor and patch updates; `pnpm-workspace.yaml` exempts them from pnpm's release-age
wait, so that pull request can install it.

## What a design is

- One small Vite project, built only from shadcn/ui's components, with `@cantilevr/lume-tokens`' values:
  the pages import its `tokens.css`, the emails its TypeScript module. No raw colours, sizes or
  one-off styles, and no branding: branding later changes the tokens' values only.
- Every page in each of its states, in Portuguese and English: Console's at laptop and tablet widths,
  lume-cellar's at phone and desktop widths.
- It guides a page until it's built; the page's doc, in its app's repo, links to it.
- The app's code is never copied from it: it is built from the page's doc and the app's own components. The design
  only shows what it should look like.
- Once the milestone that builds a page lands, the real page is the reference, and its designs are
  deleted. A later change to the page gets a new design, if it needs one.
