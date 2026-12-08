// Publishes the site to GitHub Pages: builds it for the repository's Pages
// address, then puts the result on the `gh-pages` branch, which Pages serves.
// Run it with `yarn pages`.

import { execFileSync } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const out = join(root, 'out')
const git = (args, cwd = root) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim()

// github.com/<owner>/<repo> is served at <owner>.github.io/<repo>.
const remote = git(['remote', 'get-url', 'origin'])
const match = remote.match(/github\.com[:/]([^/]+)\/(.+?)(?:\.git)?$/)
if (!match) throw new Error(`origin is not a GitHub repository: ${remote}`)
const [, owner, repo] = match
const basePath = `/${repo}`
const siteUrl = `https://${owner.toLowerCase()}.github.io${basePath}`

execFileSync('yarn', ['build'], {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_SITE_URL: siteUrl },
})

// Pages leaves out folders that start with an underscore, such as _next,
// unless this file is there.
writeFileSync(join(out, '.nojekyll'), '')

// The branch only ever holds the latest build, so it is replaced each time.
// The build is signed with the same name as the latest commit on this branch.
const source = git(['rev-parse', '--short', 'HEAD'])
const author = ['-c', `user.name=${git(['log', '-1', '--format=%an'])}`, '-c', `user.email=${git(['log', '-1', '--format=%ae'])}`]
const scratch = join(out, '.git')

rmSync(scratch, { recursive: true, force: true })
try {
  git(['init', '--quiet', '--initial-branch=gh-pages'], out)
  git(['add', '--all'], out)
  git([...author, 'commit', '--quiet', '--message', `Publish ${source}`], out)
  git(['push', '--force', '--quiet', remote, 'gh-pages'], out)
} finally {
  rmSync(scratch, { recursive: true, force: true })
}

console.log(`Published. ${siteUrl}/ shows it within a minute or two.`)
