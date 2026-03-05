import i18next from "i18next";
import I18nextBrowserLanguageDetector from "i18next-browser-languagedetector";
import Backend from "i18next-http-backend";
import { initReactI18next } from "react-i18next";
import translationEN from "./../../public/locales/en.json"
import translationRU from "./../../public/locales/ru.json"
import translationJP from "./../../public/locales/jp.json"
const resources = {
    en: {
        translation: translationEN,
    },
    ru: {
        translation: translationRU,
    },
    jp: {
        translation: translationJP,
    },
}

i18next.use(Backend).use(I18nextBrowserLanguageDetector).use(initReactI18next).init({
    resources,
    lng: "ru",
    fallbackLng: "en",
    debug: true,
    interpolation: {
        escapeValue: false
    },
})

export default i18next;