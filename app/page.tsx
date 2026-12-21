import fs from 'fs'
import path from 'path'
import ClientPage from './client-page'

interface Tool {
  id: string
  name: string
  category: string
  pricing: string
  replaces: string
  description: string
  url: string
  tags: string[]
  selfHostable: boolean
  migrationDifficulty: string
  monthlyCostSaved: number
  votes: number
}

function getTools(): Tool[] {
  const filePath = path.join(process.cwd(), 'data/tools.json')
  const fileData = fs.readFileSync(filePath, 'utf8')
  const jsonData = JSON.parse(fileData)
  return jsonData.tools
}

export default function Page() {
  const tools = getTools()
  return <ClientPage initialTools={tools} />
}
