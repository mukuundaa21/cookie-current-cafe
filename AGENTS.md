<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project decisions
- Router: TanStack Start file routes (/, /menu, /gallery, /contact) — the brief said React Router, but this stack fixes TanStack Router; do not add react-router-dom.
- Page background: the cookie artwork asset (src/assets/cafe-background.png.asset.json) is a fixed layer behind every page, rendered in src/routes/__root.tsx. Mustard (#FFBE38) stays an accent color only, never a page background.
- Hero scroll video: JPEG frames go in public/assets/hero-frames/ named frame_001.jpg, frame_002.jpg, … (no gaps). Hero.tsx probes the count on mount and scrubs frames by scroll; config lives in src/data/heroFrames.ts.
- Menu content lives in src/data/menu.ts (placeholder items until the real menu is provided).
