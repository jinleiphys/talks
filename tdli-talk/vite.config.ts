import { defineConfig } from 'vite'
import { realpathSync } from 'node:fs'

// node_modules is a link to ~/.cache/talk-build (keeps it out of Nextcloud)
export default defineConfig({ server: { fs: { allow: [process.cwd(), realpathSync('node_modules')] } } })
