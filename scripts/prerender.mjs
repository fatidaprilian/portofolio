import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const ssrDir = path.join(rootDir, 'dist-ssr')
const htmlPath = path.join(distDir, 'index.html')
const mountMarker = '<div id="app"></div>'

async function prerender() {
  if (!fs.existsSync(htmlPath)) {
    throw new Error(`Client build missing: ${htmlPath}`)
  }

  try {
    await build({
      root: rootDir,
      logLevel: 'silent',
      build: {
        ssr: path.resolve(rootDir, 'src/entry-server.js'),
        outDir: ssrDir,
        emptyOutDir: true,
        rollupOptions: {
          output: {
            entryFileNames: 'entry-server.mjs'
          }
        }
      }
    })

    const serverEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.mjs')).href
    const { render } = await import(serverEntryUrl)
    const appHtml = await render()

    if (!appHtml || !appHtml.includes('<main') || !appHtml.includes('<h1')) {
      throw new Error('Prerendered HTML failed sanity check (missing <main> or <h1>)')
    }

    const template = fs.readFileSync(htmlPath, 'utf-8')
    if (!template.includes(mountMarker)) {
      throw new Error(`Mount marker "${mountMarker}" not found in dist/index.html`)
    }

    const renderedHtml = template.replace(mountMarker, `<div id="app">${appHtml}</div>`)
    fs.writeFileSync(htmlPath, renderedHtml, 'utf-8')

    console.log(`Prerendered dist/index.html (${Buffer.byteLength(appHtml, 'utf-8')} bytes app HTML)`)
  } finally {
    fs.rmSync(ssrDir, { recursive: true, force: true })
  }
}

prerender().catch((err) => {
  console.error(`Prerender failed: ${err.message}`)
  process.exitCode = 1
})
