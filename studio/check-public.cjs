const fs = require('node:fs')
const path = require('node:path')

// Sanity bundles dashboard configuration into publicly downloadable JavaScript.
for (const entry of fs.readdirSync('dist', {recursive: true, withFileTypes: true})) {
  if (!entry.isFile() || !/\.(js|map|json|html)$/i.test(entry.name)) continue
  const file = path.join(entry.parentPath, entry.name)
  if (/buildHookId|api\.netlify\.com\/build_hooks\//i.test(fs.readFileSync(file, 'utf8'))) {
    throw new Error('A Netlify build hook was included in ' + file)
  }
}
