import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rolldownOptions: {
      onwarn(warning, report) {
        // This client-only app does not consume React Server Component boundaries.
        if (
          warning.code === 'MODULE_LEVEL_DIRECTIVE' &&
          warning.message.includes('"use client"') &&
          /node_modules[/\\](framer-motion|lucide-react|motion-dom)[/\\]/.test(warning.message)
        ) return
        report(warning)
      },
    },
  },
})
