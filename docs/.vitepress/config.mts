import { defineConfig } from 'vitepress'
import server from '../data/server.json'

export default defineConfig({
  lang: 'es-MX',
  title: 'Guía del servidor',
  description: 'Instalación del modpack y acceso al servidor privado de Minecraft.',
  base: process.env.DOCS_BASE || '/',
  markdown: {
    config(md) {
      md.core.ruler.before('block', 'server-values', state => {
        for (const [key, value] of Object.entries(server)) {
          if (value !== null) state.src = state.src.replaceAll(`{{@${key}}}`, String(value))
        }
      })
    }
  },
  themeConfig: {
    nav: [{ text: 'Instalación', link: '/' }, { text: 'Fotos y discos', link: '/guide/discord' }],
    outline: { label: 'En esta página' },
    docFooter: { prev: 'Anterior', next: 'Siguiente' },
    sidebarMenuLabel: 'Índice', returnToTopLabel: 'Volver arriba',
    darkModeSwitchLabel: 'Tema', lightModeSwitchTitle: 'Activar tema claro', darkModeSwitchTitle: 'Activar tema oscuro',
    skipToContentLabel: 'Saltar al contenido'
  }
})
