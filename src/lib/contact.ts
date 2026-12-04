import { hasWhatsApp, site } from '../config/site'

const DEFAULT_MESSAGE = 'Olá! Vim pelo site e quero saber mais sobre as aulas de Jiu-Jitsu do CT ZMT PTN.'

export function whatsappLink(message = DEFAULT_MESSAGE) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

/** Link principal de conversão: WhatsApp quando configurado, senão Direct do Instagram. */
export function contactLink(message?: string) {
  return hasWhatsApp ? whatsappLink(message) : site.instagram.direct
}

export const contactChannelLabel = hasWhatsApp ? 'WhatsApp' : 'Direct do Instagram'
