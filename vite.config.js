import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages serves the app from https://<user>.github.io/<repo>/, so the
// build needs a matching base path in production. Override it with the
// GHPAGES_BASE env var if the repository is not named "scrum-poker".
const base = process.env.GHPAGES_BASE ?? '/scrum-poker/'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? base : '/',
  plugins: [vue()],
}))
