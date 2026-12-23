export const meta = {
  name: 'lane-cycle',
  description: 'One blog cycle: write new articles, merge sequel clusters, verify both, draft social posts',
  whenToUse: 'Run by lane 1 with args {date, repo, posts, merges}. See lanes/README.md.',
  phases: [
    { title: 'Make', detail: 'writer and consolidator lanes' },
    { title: 'Check', detail: 'independent verification' },
    { title: 'Fix', detail: 'repair blocker and major defects' },
    { title: 'Social', detail: 'drafts only, nothing is posted' },
  ],
}

// posts:  [{slug, title, question, category, themeId, sources, angle, worktree, port, screenshots}]
// merges: [{canonical, retire: [slug], patchFile}]
const { date, repo, posts = [], merges = [] } = args

const WRITTEN = {
  type: 'object',
  properties: {
    ready: { type: 'boolean' },
    commit: { type: 'string', description: 'sha of the commit holding the article files' },
    title: { type: 'string' },
    headline: { type: 'string', description: 'the one-sentence finding' },
    notes: { type: 'string', description: 'problems, caveats, or why not ready; under 80 words' },
  },
  required: ['ready', 'commit', 'title', 'headline', 'notes'],
}
const VERDICT = {
  type: 'object',
  properties: {
    verdict: { type: 'string', enum: ['pass', 'fix', 'reject'] },
    defects: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          severity: { type: 'string', enum: ['blocker', 'major', 'minor'] },
          where: { type: 'string' },
          problem: { type: 'string' },
          evidence: { type: 'string' },
          fix: { type: 'string' },
        },
        required: ['severity', 'where', 'problem'],
      },
    },
    summary: { type: 'string', description: 'under 80 words' },
  },
  required: ['verdict', 'defects', 'summary'],
}
const MERGED = {
  type: 'object',
  properties: {
    ok: { type: 'boolean' },
    dropped: { type: 'array', items: { type: 'string' }, description: 'claims removed because unverifiable or wrong' },
    summary: { type: 'string', description: 'under 80 words' },
  },
  required: ['ok', 'dropped', 'summary'],
}

const brief = (value) => JSON.stringify(value, null, 2)

async function writePost(post) {
  const writer = await agent(
    `You are a writer lane. Read ${post.worktree}/lanes/prompts/writer.md and follow it.\nToday is ${date}.\nBrief:\n${brief(post)}`,
    { label: `write:${post.slug}`, phase: 'Make', schema: WRITTEN },
  )
  if (!writer || !writer.ready) return { post, writer, ok: false }

  const check = (label) =>
    agent(
      `You are a checker lane. Read ${post.worktree}/lanes/prompts/checker.md and follow it.\nToday is ${date}.\nArticle under review:\n${brief({ ...post, commit: writer.commit, title: writer.title })}`,
      { label, phase: 'Check', schema: VERDICT },
    )
  const verdict = await check(`check:${post.slug}`)
  if (!verdict || verdict.verdict !== 'fix') {
    return { post, writer, verdict, ok: !!verdict && verdict.verdict === 'pass' }
  }

  const fixer = await agent(
    `You are fixing a writer lane's article in the worktree ${post.worktree}. Read ${post.worktree}/lanes/prompts/writer.md. ` +
      `Today is ${date}. Fix every blocker and major defect below, and minor ones if cheap. Check each claimed defect against ` +
      `the source before changing anything. Re-run the checks and commit only the article's files.\n` +
      `Brief:\n${brief(post)}\nDefects:\n${brief(verdict.defects)}`,
    { label: `fix:${post.slug}`, phase: 'Fix', schema: WRITTEN },
  )
  // Blockers get a second independent look; smaller fixes are spot-checked by lane 1.
  const blocked = verdict.defects.some((d) => d.severity === 'blocker')
  const recheck = fixer && fixer.ready && blocked ? await check(`recheck:${post.slug}`) : null
  const ok = !!fixer && fixer.ready && (!blocked || (!!recheck && !recheck.defects.some((d) => d.severity === 'blocker')))
  return { post, writer, verdict, fixer, recheck, ok }
}

async function mergeCluster(merge) {
  const draft = await agent(
    `You are a consolidator lane, working in ${repo} (read-only there). Read ${repo}/lanes/prompts/consolidator.md and follow it.\n` +
      `Today is ${date}.\nBrief:\n${brief(merge)}`,
    { label: `merge:${merge.canonical}`, phase: 'Make', schema: MERGED },
  )
  if (!draft || !draft.ok) return { merge, draft, ok: false }

  const review = await agent(
    `You are a checker lane reviewing a merged page before it replaces a published article. Work in ${repo}. ` +
      `Read ${repo}/lanes/prompts/consolidator.md and ${repo}/lanes/prompts/checker.md (numbers, claims, sources, writing). ` +
      `Today is ${date}. The draft is the JSON file ${merge.patchFile}. Verify its numbers and claims against the cited ` +
      `sources and the canonical dashboard's data. You may edit that JSON file to correct errors and remove what you cannot ` +
      `verify; edit nothing else. Set ok=false only if the page should not replace the current one.\nBrief:\n${brief(merge)}`,
    { label: `check:${merge.canonical}`, phase: 'Check', schema: MERGED },
  )
  return { merge, draft, review, ok: !!review && review.ok }
}

const [written, merged] = await parallel([
  () => pipeline(posts, writePost),
  () => pipeline(merges, mergeCluster),
])

const passed = [
  ...(written || []).filter((r) => r && r.ok).map((r) => ({ slug: r.post.slug, readFrom: `${r.post.worktree}/src/content/posts/${r.post.slug}.ts` })),
  ...(merged || []).filter((r) => r && r.ok).map((r) => ({ slug: r.merge.canonical, readFrom: r.merge.patchFile })),
]
const social = passed.length
  ? await agent(
      `You are the social drafts lane. Read ${repo}/lanes/prompts/social.md and follow it. Write the drafts under ${repo}/lanes/social/ ` +
        `and change nothing else. Today is ${date}.\nArticles:\n${brief(passed)}\nReply with the list of files you wrote.`,
      { label: 'social', phase: 'Social', effort: 'low' },
    )
  : null

return { written, merged, social }
