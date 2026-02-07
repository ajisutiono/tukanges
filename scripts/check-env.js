const required = [
  'VITE_CONTENTFUL_SPACE_ID',
  'VITE_CONTENTFUL_ACCESS_TOKEN'
]

const missing = required.filter((k) => !process.env[k])

if (missing.length > 0) {
  console.error('[check-env] Missing required build-time env vars:')
  missing.forEach((k) => console.error(`  - ${k}`))
  console.error('\nSet them in your EdgeOne Pages project (Build / Environment Variables) and re-deploy.')
  process.exit(1)
}

console.log('[check-env] All required env vars present.')
