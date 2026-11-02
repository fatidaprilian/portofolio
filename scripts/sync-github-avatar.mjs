import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const targetPath = path.resolve(__dirname, '../public/avatar-github.jpg')

async function syncAvatar() {
  const username = 'fatidaprilian'
  try {
    const res = await fetch(`https://api.github.com/users/${username}`)
    if (!res.ok) {
      throw new Error(`GitHub API returned status ${res.status}`)
    }
    const user = await res.json()
    if (!user.avatar_url) {
      throw new Error('Avatar URL not found')
    }
    const imgRes = await fetch(user.avatar_url)
    if (!imgRes.ok) {
      throw new Error(`Failed to download avatar: ${imgRes.status}`)
    }
    const buffer = Buffer.from(await imgRes.arrayBuffer())
    fs.writeFileSync(targetPath, buffer)
    console.log(`Successfully synced GitHub avatar for ${username} to ${targetPath}`)
  } catch (err) {
    console.error(`Avatar sync failed: ${err.message}`)
    process.exitCode = 1
  }
}

syncAvatar()

