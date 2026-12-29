const fs = require('node:fs')

// Sanity 2.36.2 renders provider buttons directly under a ul. Use the default
// Stack container instead. Keep the upstream buttons and login logic intact.
const file = require.resolve('@sanity/default-login/lib/LoginDialogContent')
const source = fs.readFileSync(file, 'utf8')
const providers = 'as: "ul"\n    }, providers.map('
const corrected = 'as: "div"\n    }, providers.map('
if (require('@sanity/default-login/package.json').version !== '2.36.2' ||
    (!source.includes(providers) && !source.includes(corrected))) {
  throw new Error('Recheck the Sanity provider markup before updating the login patch')
}
if (source.includes(providers)) {
  fs.writeFileSync(file, source.replace(providers, corrected))
}
