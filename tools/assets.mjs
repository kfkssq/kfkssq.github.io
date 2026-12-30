import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join } from 'node:path'
const files = readdirSync('static', { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile() && f.parentPath !== 'static')
  .map((f) => join(f.parentPath, f.name).replaceAll('\\', '/'))
  .sort()
if (!files.length) throw Error('Missing public media')
const manifest = 'assets-manifest.json'
const index = process.argv.includes('--index')
const expected = index ? {} : JSON.parse(readFileSync(manifest, 'utf8'))
const actual = {}
let size = 0
for (const file of files) {
  const bytes = readFileSync(file)
  size += bytes.length
  actual[file] = createHash('sha256').update(bytes).digest('hex')
}
if (index) writeFileSync(manifest, JSON.stringify(actual, null, 2) + '\n')
else {
  const changed = [...new Set([...Object.keys(expected), ...files])].filter(
    (key) => expected[key] !== actual[key],
  )
  if (changed.length)
    throw Error(
      'Check media before reindexing: ' + changed.slice(0, 8).join(', '),
    )
}
console.log(files.length + ' files, ' + (size / 1048576).toFixed(1) + ' MiB')
