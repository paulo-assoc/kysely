import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import forEachFile from './util/for-each-file.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distPath = path.join(__dirname, '..', 'dist', 'esm', 'package.json')
const declarationRoot = path.dirname(distPath)

fs.writeFileSync(
  distPath,
  JSON.stringify({ type: 'module', sideEffects: false }),
)

forEachFile(declarationRoot, (filePath) => {
  if (!filePath.endsWith('.d.ts')) {
    return
  }

  const contents = fs.readFileSync(filePath, 'utf8')
  const fixedContents = contents.replace(
    /(from\s+|import\s*\(\s*|import\s+)(["'])(\.\.?\/[^"' \r\n]+)\.ts\2/g,
    '$1$2$3.js$2',
  )

  fs.writeFileSync(filePath, fixedContents)
})
