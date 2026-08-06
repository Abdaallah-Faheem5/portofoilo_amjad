import i18n from 'i18next'
import HttpBackend from 'i18next-http-backend'
import { initReactI18next } from 'react-i18next'

const storedLanguage = localStorage.getItem('portfolio-language')
const browserLanguage = navigator.language.toLowerCase().startsWith('ar') ? 'ar' : 'en'

const i18nReady = i18n
  .use(HttpBackend)
  .use(initReactI18next)
  .init({
    backend: { loadPath: '/locales/{{lng}}/translation.json' },
    fallbackLng: 'en',
    supportedLngs: ['en', 'ar'],
    lng: storedLanguage || browserLanguage,
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  })

function applyDocumentLanguage(language) {
  const isArabic = language === 'ar'
  document.documentElement.lang = language
  document.documentElement.dir = isArabic ? 'rtl' : 'ltr'
  document.documentElement.dataset.language = language
}

i18n.on('languageChanged', (language) => {
  localStorage.setItem('portfolio-language', language)
  applyDocumentLanguage(language)
})

await i18nReady
applyDocumentLanguage(i18n.resolvedLanguage || i18n.language)

export default i18n
