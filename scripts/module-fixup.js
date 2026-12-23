const fs = require('fs')
const path = require('path')

const distPath = path.join(__dirname, '..', 'dist', 'esm', 'package.json')

fs.writeFileSync(
  distPath,
  JSON.stringify({ type: 'module', sideEffects: false }),
)
