import { MetadataRoute } from 'next'
import fs from 'fs'
import path from 'path'

interface Tool {
  id: string
}

function getTools(): Tool[] {
  const filePath = path.join(process.cwd(), 'data/tools.json')
  const fileData = fs.readFileSync(filePath, 'utf8')
  return JSON.parse(fileData).tools
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://altbase-app.vercel.app'
  const tools = getTools()

  const toolUrls = tools.map((tool) => ({
    url: `${baseUrl}/alternative/${tool.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    ...toolUrls,
  ]
}
