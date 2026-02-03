import { createClient } from 'contentful'

const client = createClient({
  space: import.meta.env.VITE_SPACE_ID,
  accessToken: import.meta.env.VITE_ACCESS_TOKEN,
})

export async function getJerseys(){
  const res = await client.getEntries({
    content_type: 'jerseys',
    include: 2
  })

  const assets = res.includes?.Asset || []

  return res.items.map(item => {
    const pictureId = item.fields.picture?.sys?.id
    const asset = assets.find(a => a.sys.id === pictureId)

    const imageUrl = asset?.fields?.file?.url
      ? `https:${asset.fields.file.url}`
      : null

    const category = Array.isArray(item.fields.category)
      ? item.fields.category.join(', ')
      : item.fields.category || ''

    return {
      name: item.fields.name || '',
      category,
      price: item.fields.price ?? '',
      featured: !!item.fields.featured,
      description:
        item.fields.description?.content?.[0]?.content?.[0]?.value || '',
      image: imageUrl
    }
  })
}
