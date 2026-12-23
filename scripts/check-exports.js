/**
 * This script ensures all files in a path are exported in the index.ts file.
 * For now it only checks the operation-node folder, as we've had issues with
 * missing exports there.
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import forEachFile from './util/for-each-file.js'

let errorsFound = false
const __dirname = path.dirname(fileURLToPath(import.meta.url))

function checkExports(dir) {
  const indexFileContents = fs.readFileSync(
    path.join(__dirname, '..', 'src/index.ts'),
    'utf-8',
  )

  forEachFile(dir, (filePath) => {
    if (filePath.endsWith('.ts')) {
      const normalizedFilePath = filePath.split(path.sep).join('/')
      const expectedExportPath = normalizedFilePath.replace(
        /^.+\/src\/(.+)\.ts$/,
        "'./$1.js'",
      )

      if (!indexFileContents.includes(expectedExportPath)) {
        console.log(`Missing export: ${expectedExportPath}`)
        errorsFound = true
      }
    }
  })
}

checkExports(path.join(__dirname, '..', 'src/operation-node'))

if (errorsFound) {
  console.log(' ')
  console.log('check-exports.js failed!')
  process.exit(1)
}
