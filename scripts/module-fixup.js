import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distPath = path.join(__dirname, '..', 'dist', 'esm', 'package.json')

fs.writeFileSync(
  distPath,
  JSON.stringify({ type: 'module', sideEffects: false }),
)
