import { createClient } from 'contentful'

const SPACE_ID = import.meta.env.VITE_CONTENTFUL_SPACE_ID
const ACCESS_TOKEN = import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN

const client = createClient({
  space: SPACE_ID,
  accessToken: ACCESS_TOKEN
})

function richTextToPlainText(node) {
  if (!node) return ''
  if (typeof node === 'string') return node
  if (node.nodeType === 'text') return node.value || ''
  if (Array.isArray(node)) return node.map(richTextToPlainText).join('')
  if (node.content) return node.content.map(richTextToPlainText).join('')
  return ''
}

export async function fetchProducts() {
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
