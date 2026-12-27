import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import translationEn from "../assests/trans/en.json";
import translationAr from "../assests/trans/ar.json";

// the translations
const defaultLang = sessionStorage.getItem("lng");

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources: {
      en: {
        translation: translationEn,
      },
      ar: {
        translation: translationAr,
      },
    },
    lng: defaultLang,
    fallbackLng: "ar",

    // keySeparator: false,
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
