/**
 * Configuração central do site.
 * Todos os dados abaixo vêm do Instagram público @zmtptn e do post oficial
 * da @zemario_team. Para ativar o WhatsApp, preencha `whatsapp` apenas com
 * números (DDI + DDD + número), ex.: '5573999999999'. Enquanto estiver vazio,
 * todos os botões de contato levam ao Direct do Instagram.
 */
export const site = {
  name: 'ZMT PTN',
  fullName: 'CT ZMT PTN',
  team: 'Zé Mário Team',
  teamSince: 1996,
  ctFounded: 'abril de 2024',
  city: 'Presidente Tancredo Neves',
  state: 'BA',
  tagline: 'Respeito, força e superação.',
  motto: 'Formando Campeões',

  instagram: {
    handle: 'zmtptn',
    url: 'https://www.instagram.com/zmtptn/',
    direct: 'https://ig.me/m/zmtptn',
  },
  professor: {
    name: 'Tarcísio Souza',
    handle: 'tarcisiosouza1000',
    url: 'https://www.instagram.com/tarcisiosouza1000/',
  },
  /** Destaque “Horários” do Instagram */
  scheduleUrl: 'https://www.instagram.com/stories/highlights/18094963814496783/',
  teamUrl: 'https://www.instagram.com/zemario_team/',

  whatsapp: '' as string,
  phone: '' as string,
  address: '' as string,
} as const

export const hasWhatsApp = site.whatsapp.length > 0
