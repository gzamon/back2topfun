import {getRequestConfig} from "next-intl/server"

export default getRequestConfig(async ({locale}) => {
  // Ensure locale is valid, otherwise use default value
  const supportedLocales = ['en']
  const validLocale = locale && supportedLocales.includes(locale) ? locale : 'en'
  
  return {
    locale: validLocale,
    messages: (await import(`../messages/${validLocale}.json`)).default
  }
})