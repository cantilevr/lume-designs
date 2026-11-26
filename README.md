# lume-designs

Throwaway designs that guide the screens of lume's apps. Nothing here is part of a product: no app
imports it, and it is never tested, deployed or released. It is published only as a private page, to
review the designs.

| Folder | Holds |
|---|---|
| `src/console/` | Console's screens, their text in both languages, and their fake data |
| `src/viewer/` | The page that shows each screen in each state, language and size |
| `src/components/ui/` | shadcn/ui's components, as shadcn adds them |

`pnpm dev` runs it; `pnpm page` builds `dist/page.html`, the page published for review.

## What a design is

- One small Vite project, built only from shadcn/ui's components and its semantic tokens, with its
  neutral theme. No raw colours, sizes or one-off styles, and no branding: branding later changes the
  tokens' values only.
- Every screen in each of its states, in Portuguese and English, at laptop and tablet widths.
- It guides a screen until the screen is built; the screen's doc, in its app's repo, links to it.
- The app's code is never copied from it: it is built from the screen's doc and `lume-ui`. The design
  only shows what it should look like.
- Once the screen is built, the real screen is the reference, and its design is deleted in the pull
  request that builds it. A later change to the screen gets a new design, if it needs one.
