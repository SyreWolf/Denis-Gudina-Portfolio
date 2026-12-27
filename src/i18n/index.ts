import i18next from "i18next"
import en from "./en.json"
import es from "./es.json"

export const defaultLocale = "es"

export const locales = [
  { code: "es", name: "Español", path: "/" },
  { code: "en", name: "English", path: "/en/" },
]

i18next.init({
  lng: defaultLocale,
  fallbackLng: defaultLocale,
  initAsync: false,
  resources: { es: { translation: es }, en: { translation: en } },
})

export default i18next
