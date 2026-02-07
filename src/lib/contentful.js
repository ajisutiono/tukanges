import { createClient } from 'contentful'

const SPACE_ID = import.meta.env.VITE_CONTENTFUL_SPACE_ID
const ACCESS_TOKEN = import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN

let client = null

if (SPACE_ID && ACCESS_TOKEN) {
  client = createClient({
    space: SPACE_ID,
    accessToken: ACCESS_TOKEN
  })
} else {
  // Fail safe: do not create client when env vars are missing to avoid runtime crash in production
  console.warn('[Contentful] Missing env variables: VITE_CONTENTFUL_SPACE_ID or VITE_CONTENTFUL_ACCESS_TOKEN. Contentful client not initialized. Set them in your build environment to enable product fetching.')
}

function richTextToPlainText(node) {
  if (!node) return ''
  if (typeof node === 'string') return node
  if (node.nodeType === 'text') return node.value || ''
  if (Array.isArray(node)) return node.map(richTextToPlainText).join('')
  if (node.content) return node.content.map(richTextToPlainText).join('')
  return ''
}

export async function fetchProducts() {
  if (!client) {
    console.warn('[Contentful] fetchProducts() called but client not initialized — returning empty array.')
    return []
  }

  const res = await client.getEntries({ content_type: 'tukangEs' })
  return res.items.map((item) => {
    const rawDesc = item.fields.description
    const description = rawDesc ? richTextToPlainText(rawDesc).trim() : ''

    return {
      id: item.sys.id,
      name: item.fields.name,
      description,
      price: item.fields.price,
      category: item.fields.category,
      featured: item.fields.featured,
      image: item.fields.image?.fields?.file?.url ? `https:${item.fields.image.fields.file.url}` : null
    }
  })
}

export default client
