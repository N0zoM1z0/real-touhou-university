# Real Touhou University: read this first

A playable Touhou campus. Bun and TypeScript, Canvas 2D (3D is optional and lazy), one simulation in `src/shared/` that runs on a server or inside the tab. A push to `main` deploys to https://n0zom1z0.github.io/real-touhou-university/.

| Where | What |
| :--- | :--- |
| `HANDOFF.md` | Where things stand, rules, layout, architecture, checklist, and what nobody has tried yet. Section 0 first |
| `docs/TOYS.md` | One note for each toy and each room, by place. Read the first part before adding one, and the note of whatever you change |
| `README.md` | What a player sees. Spoils nothing that is hidden |
| `docs/3D_CAMPUS_ROADMAP.md` | How 3D was built, in December 2026. History, not a description of today |

## Commands

```bash
bun install
bun run check    # types and unused code, src/ only
bun test         # all of it, in one process, as GitHub does
bun run dev      # build and serve on http://localhost:3000
```

## Rules that are easy to break

- Everything a player can read, and every comment, commit and document, is in English or Japanese. No Chinese, no emoji on screen.
- No new runtime dependency, no unused code. Whatever is not needed on arrival is a lazy `import()`.
- `public/dist` is in git. Clear it, build, and commit it last, on its own.
- A new kanji or kana on screen needs `scripts/subset_fonts.py`; `tests/ui.test.ts` says so.
- Some things in the game are hidden on purpose, in the terminal and in the seasonal toys. Do not list or explain them in documents, issues, commits or pull requests, and do not "fix" them; the tests keep them as they are.
- Nothing typed into the terminal is ever evaluated, and nothing Satori reads is ever kept.
- Do not push, open a pull request or merge unless you were asked to. After a merge, watch the Pages run until it is green: a failed one leaves the old site up and tells nobody.
- When something is finished, bring `HANDOFF.md` section 0 and the note in `docs/TOYS.md` up to date in the same branch.
