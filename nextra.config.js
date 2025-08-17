const withNextra = require('nextra')({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.jsx',
  defaultShowCopyCode: true,
  flexsearch: {
    codeblocks: true
  },
  staticImage: true,
  mdxOptions: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
})

module.exports = withNextra({
  // Next.js Konfiguration
  experimental: {
    esmExternals: 'loose'
  },
  // Nextra-spezifische Einstellungen
  nextraConfig: {
    // Automatische Generierung der Sidebar
    defaultShowCopyCode: true,
    // Code-Highlighting
    codeHighlight: true,
    // Suchfunktionalität
    search: {
      codeblocks: true
    },
    // Feedback-Button
    feedback: {
      content: 'Frage? → Gib uns Feedback'
    },
    // Edit-Button
    editLink: {
      component: null // Deaktiviert, da wir kein GitHub-Repo haben
    }
  }
})

