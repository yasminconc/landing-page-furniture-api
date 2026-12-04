import { mkdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { env } from '../../config/env'
import type { Storage } from './storage'

export const diskStorage: Storage = {
  async put(key, body) {
    const file = path.join(env.UPLOADS_DIR, key)
    await mkdir(path.dirname(file), { recursive: true })
    await writeFile(file, body)
  },

  async removeFolder(prefix) {
    await rm(path.join(env.UPLOADS_DIR, prefix), { recursive: true, force: true })
  },
}