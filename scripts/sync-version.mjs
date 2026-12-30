// Copies the version that `changeset version` wrote to package.json into orca-plugin.json, which Orca reads.
import { readFileSync, writeFileSync } from 'node:fs'

const { version } = JSON.parse(readFileSync('package.json', 'utf8'))
const manifestPath = 'orca-plugin.json'
const manifest = readFileSync(manifestPath, 'utf8')
const versionLine = /^( {2}"version": ")[^"]+(",?)$/m

if (!versionLine.test(manifest)) {
  throw new Error(`No top-level "version" line in ${manifestPath}`)
}

writeFileSync(manifestPath, manifest.replace(versionLine, `$1${version}$2`))
console.log(`${manifestPath} is at ${version}`)
