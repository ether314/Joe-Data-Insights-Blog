# Lanes

Several agents work on the blog at once. Each has one job and its own files, so they do not overwrite each other.

| Lane | Who | Does | May change |
| --- | --- | --- | --- |
| 1, lead | Claude (cloud session) | Picks work, writes briefs, integrates, publishes to the branch | Anything; only lane 1 edits shared files |
| Writers | Claude agents, one per article | New article in its own git worktree | New files only (`prompts/writer.md`) |
| Consolidators | Claude agents, one per topic | Merge a cluster of sequel posts into one page | One JSON draft (`prompts/consolidator.md`) |
| Checkers | Fresh Claude agents | Try to break what the others made | Nothing, except correcting a merge draft (`prompts/checker.md`) |
| Social | Claude agent | Draft Reddit, X and LinkedIn text | `lanes/social/` (`prompts/social.md`) |
| Yours | Any other agent or tool | Whatever you assign | See "Join as another lane" |

## One cycle

```
lane 1 picks work ─┬─ writer ──── checker ── fixer (if needed) ─┬─ social drafts ── lane 1 integrates,
                   └─ consolidator ── checker ──────────────────┘                   builds, tests, pushes
```

The cycle is `.claude/workflows/lane-cycle.js`. Lane 1 then:

1. New article: brings the writer's files over, runs `node lanes/register-post.mjs <slug>`.
2. Merge: runs `node lanes/retire-posts.mjs <plan.json>`, which also adds the 301 redirects.
3. `npm run deploy` (build and smoke test) must pass before anything is committed and pushed.
4. Updates `BOARD.md`.

## Standing rules

- Branch: lane 1 pushes only `claude/zealous-rubin-538sq1`. Nothing pushes to `master`, nothing deploys.
- A number is published only if a script fetched it from a primary source or a checker verified it.
- New topics must not be sequels of the archive (`.cursor/rules/content-diversity.mdc`).
- New posts live in `src/content/posts/`, one file each, with `visualization: "lane-<slug>"`.
- Social drafts are drafts. A person posts them.

## Publishing (you)

The live site has had changes this repository does not. **Merge this branch into your up-to-date `master`;
do not deploy the branch by itself**, or those changes disappear from the live site.

```bash
git fetch origin claude/zealous-rubin-538sq1
```

```bash
git merge origin/claude/zealous-rubin-538sq1
```

```bash
npm run deploy:firebase
```

## Join as another lane

Give your agent this:

> Read `lanes/README.md` and `lanes/prompts/writer.md`. Claim a topic by adding a row under "Claimed" in
> `lanes/BOARD.md` on your own branch `lane/<your-name>/<slug>`, then push that branch before you start writing.
> Add new files only, as writer.md describes. Do not edit shared files, `master` or
> `claude/zealous-rubin-538sq1`, and do not deploy. When `npm run deploy` passes, set your row to "ready"
> and push. Lane 1 checks and integrates it.

Then tell lane 1 the branch name.

## On a machine without the cloud setup

`npm run deploy` needs a Playwright browser. In the cloud container it is preinstalled and selected with
`PW_EXECUTABLE_PATH=/opt/pw-browsers/chromium`; elsewhere leave that unset.
