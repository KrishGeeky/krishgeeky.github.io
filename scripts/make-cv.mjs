// Prints the built CV page (out/cv.html) to a PDF with a local Chrome, and
// saves it where the site's "Download PDF" button points.
// Run it with `yarn cv` whenever the content in content/site.ts changes.

import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { copyFile, readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'

const root = join(import.meta.dirname, '..')
const out = join(root, 'out')
const pdfName = 'Sai-Krishna-CV.pdf'

const chrome =
  process.env.CHROME_PATH ??
  [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ].find(existsSync)

if (!chrome) throw new Error('Chrome was not found. Set CHROME_PATH to its location.')
if (!existsSync(join(out, 'cv.html'))) throw new Error('out/cv.html is missing. Run `yarn build` first.')

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png' }

// A tiny file server for the built site, so the page loads its fonts and styles.
const server = createServer(async (request, response) => {
  const path = normalize(decodeURIComponent(new URL(request.url, 'http://localhost').pathname))
  try {
    const body = await readFile(join(out, path))
    response.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' })
    response.end(body)
  } catch {
    response.writeHead(404).end()
  }
})

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
const { port } = server.address()

const target = join(root, 'public', pdfName)
const code = await new Promise((resolve) => {
  const run = spawn(
    chrome,
    ['--headless=new', '--no-pdf-header-footer', '--virtual-time-budget=5000', `--print-to-pdf=${target}`, `http://127.0.0.1:${port}/cv.html`],
    { stdio: 'ignore' },
  )
  run.on('exit', resolve)
})
server.close()

if (code !== 0) throw new Error(`Chrome exited with code ${code}.`)

// Also drop it into the build that was just made, so `out/` is ready to publish.
await copyFile(target, join(out, pdfName))
console.log(`Saved public/${pdfName}`)
