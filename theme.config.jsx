export default {
  logo: <span>📚 ISO-Check Docs</span>,
  project: {
    link: '#',
  },
  chat: {
    link: '#',
  },
  docsRepositoryBase: '#',
  footer: {
    text: 'ISO-Check Dokumentation © 2025',
  },
  head: (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta property="og:title" content="ISO-Check Dokumentation" />
      <meta property="og:description" content="Wissens-Check-App mit ISO 27001 Compliance" />
    </>
  ),
  useNextSeoProps() {
    return {
      titleTemplate: '%s – ISO-Check'
    }
  },
  primaryHue: 210,
  primarySaturation: 100,
  navigation: {
    prev: true,
    next: true
  },
  toc: {
    float: true,
    title: 'Auf dieser Seite'
  },
  search: {
    placeholder: 'Dokumentation durchsuchen...'
  },
  darkMode: true,
  nextThemes: {
    defaultTheme: 'system'
  },
  banner: {
    key: 'iso-check-docs',
    text: '🚀 Neue ISO-Check Dokumentation verfügbar!'
  }
}

