import { defineConfig } from 'vitepress'
import server from '../data/server.json'

const section = (text: string, link: string) => ({ text, link })
const guide = '/guide/'
const install = guide + 'installation/'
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
    nav: [section('Guía', guide), section('Mods', '/mods/')],
    sidebar: [
      { text: 'Guía de juego', items: [
        section('Bienvenida', guide), section('Primeros pasos', guide + 'getting-started'),
        { ...section('Instalación', install), collapsed: false, items: [
          section('Prism Launcher', install + 'prism-launcher'), section('Launcher oficial', install + 'official-launcher'),
          section('Freesm Launcher', install + 'freesm-launcher'),
          { text: 'Por sistema', collapsed: true, items: ['Windows', 'macOS', 'Linux'].map(os => section(os, install + os.toLowerCase())) }
        ] },
        section('Conexión', guide + 'connecting'), section('Chat de voz', guide + 'voice-chat'),
        section('Imágenes y música', guide + 'discord'), section('Convivencia', guide + 'rules'), section('Resolver problemas', guide + 'troubleshooting'),
        section('Preguntas frecuentes', guide + 'faq')
      ] }
    ],
    outline: { label: 'En esta página' },
    docFooter: { prev: 'Anterior', next: 'Siguiente' },
    sidebarMenuLabel: 'Índice', returnToTopLabel: 'Volver arriba',
    darkModeSwitchLabel: 'Tema', lightModeSwitchTitle: 'Activar tema claro', darkModeSwitchTitle: 'Activar tema oscuro',
    skipToContentLabel: 'Saltar al contenido'
  }
})
