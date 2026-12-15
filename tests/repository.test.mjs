import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { posix as path } from 'node:path'
import test from 'node:test'

// Read the Git index so that untracked local files cannot make the tests pass.
function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' })
}

function tracked(...options) {
  return git('ls-files', '-z', ...options).split('\0').filter(Boolean)
}

test('Locally excluded files are absent from the Git index', () => {
  const excluded = tracked('--cached', '--ignored', '--exclude-per-directory=.gitignore')
  assert.equal(excluded.length, 0, 'Review excluded files locally with git ls-files -ci --exclude-per-directory=.gitignore')
})

test('Local Markdown links point to tracked files', () => {
  const files = new Set(tracked())
  assert.ok(files.has('README.md'), 'Missing README.md')
  for (const file of files) {
    if (!file.endsWith('.md')) continue
    const markdown = git('show', ':' + file)
    for (const [, href] of markdown.matchAll(/\]\(([^\s)]+)\)/g)) {
      if (/^(?:https?:|mailto:|#)/i.test(href)) continue
      const target = decodeURIComponent(href.split(/[?#]/)[0])
      const relative = path.join(path.dirname(file), target)
      assert.ok(files.has(relative), file + ' links to missing file ' + target)
    }
  }
})
