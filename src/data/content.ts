import type { LucideIcon } from 'lucide-react'
import { Award, Flame, HeartHandshake, Medal, ShieldCheck, Users } from 'lucide-react'
import { img } from '../lib/assets'

export const navLinks = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#aulas', label: 'Aulas' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#contato', label: 'Contato' },
] as const

/** Números reais, extraídos do Instagram da equipe. */
export const facts = [
  { value: '1996', label: 'Zé Mário Team desde' },
  { value: '2 anos', label: 'de CT em PTN (abr/2024)' },
  { value: 'Kids', label: '& adultos no tatame' },
  { value: '4', label: 'filiais ZMT na região' },
] as const

/** Valores impressos no material oficial de 2 anos do CT. */
export const values = ['Disciplina', 'Respeito', 'Superação', 'Família'] as const

export type ClassItem = {
  title: string
  kicker: string
  description: string
  highlight: string
  image: string
  alt: string
  message: string
}

export const classes: ClassItem[] = [
  {
    title: 'Jiu-Jitsu Kids',
    kicker: 'Para crianças',
    description:
      'Aulas pensadas para os pequenos desenvolverem coordenação, autoconfiança e convivência em grupo — com o Jiu-Jitsu como ferramenta de formação.',
    highlight: 'Disciplina e respeito aprendidos no tatame e levados para a vida.',
    image: img('kids-podio.webp'),
    alt: 'Crianças e jovens da equipe ZMT PTN com medalhas no pódio de um campeonato',
    message: 'Olá! Quero informações sobre as aulas de Jiu-Jitsu Kids do CT ZMT PTN.',
  },
  {
    title: 'Jiu-Jitsu Adulto',
    kicker: 'Iniciantes e graduados',
    description:
      'Treinos para quem quer começar do zero ou evoluir na faixa, com técnica, condicionamento e a energia de treinar em equipe.',
    highlight: 'Evolução real, faixa a faixa, com o acompanhamento do professor.',
    image: img('faixa-azul.webp'),
    alt: 'Aluna da ZMT PTN de kimono azul durante luta em campeonato',
    message: 'Olá! Quero informações sobre as aulas de Jiu-Jitsu Adulto do CT ZMT PTN.',
  },
  {
    title: 'Graduação do Professor Tarcísio',
    kicker: 'Professor responsável',
    description:
      'Momento da graduação do professor Tarcísio Souza, responsável pelo CT ZMT PTN, recebendo a nova faixa ao lado dos mestres da Zé Mário Team.',
    highlight: 'Um professor que segue evoluindo para formar atletas e grandes seres humanos.',
    image: img('graduacao-faixa.webp'),
    alt: 'Professor Tarcísio, de kimono azul, recebendo a nova faixa durante a graduação',
    message: 'Olá! Quero saber mais sobre as aulas com o professor Tarcísio no CT ZMT PTN.',
  },
]

export type Differential = { icon: LucideIcon; title: string; text: string }

export const differentials: Differential[] = [
  {
    icon: ShieldCheck,
    title: 'Linhagem Zé Mário Team',
    text: 'Faça parte de uma equipe com história desde 1996, liderada pelo mestre fundador José Mário e pelo Sensei Alves na região.',
  },
  {
    icon: Users,
    title: 'Professor presente',
    text: 'O CT é conduzido pelo professor Tarcísio Souza, que acompanha de perto a evolução de cada aluno, das crianças aos adultos.',
  },
  {
    icon: HeartHandshake,
    title: 'Mais que uma equipe',
    text: '“ZMT mais que uma equipe — uma família.” Um ambiente de respeito, amizade e apoio mútuo dentro e fora do tatame.',
  },
  {
    icon: Award,
    title: 'Graduação com propósito',
    text: 'Faixas conquistadas com treino e entregues em cerimônias de graduação que marcam a trajetória de cada aluno.',
  },
  {
    icon: Medal,
    title: 'Vivência em campeonatos',
    text: 'Alunos que representam a ZMT em competições regionais, como a Copa Regional de Jiu-Jitsu em Gandu.',
  },
  {
    icon: Flame,
    title: 'Formação de caráter',
    text: 'Como diz a equipe: formando não só atletas, mas grandes seres humanos.',
  },
]

export type GalleryItem = { src: string; alt: string; span?: 'tall' | 'wide' }

export const gallery: GalleryItem[] = [
  { src: img('tatame-oracao.webp'), alt: 'Atleta ajoelhado em oração sobre o tatame antes da luta', span: 'tall' },
  { src: img('kids-podio.webp'), alt: 'Alunos da ZMT PTN comemorando medalhas no pódio' },
  { src: img('graduacao-faixa.webp'), alt: 'Cerimônia de graduação: troca de faixa', span: 'tall' },
  { src: img('equipe-campeonato.webp'), alt: 'Membro da equipe com camiseta e boné da ZMT em campeonato' },
  { src: img('absoluto.webp'), alt: 'Atleta comemora vitória no absoluto faixa branca x faixa azul', span: 'tall' },
  { src: img('atleta-faixa-branca.webp'), alt: 'Atleta faixa branca concentrado no tatame, em preto e branco' },
  { src: img('faixa-azul.webp'), alt: 'Aluna de kimono azul em luta de campeonato', span: 'tall' },
  { src: img('atleta-faixa-roxa.webp'), alt: 'Atleta faixa roxa da ZMT celebrando no palco', span: 'tall' },
  { src: img('2anos.webp'), alt: 'Arte comemorativa: CT ZMT PTN 2 anos — forjando guerreiros dentro e fora do tatame' },
  { src: img('equipe-ct.webp'), alt: 'Alunos kids e adultos do CT ZMT PTN reunidos no tatame', span: 'wide' },
  { src: img('vitoria-faixa-roxa.webp'), alt: 'Atleta faixa roxa da ZMT com o braço erguido pelo árbitro após vencer a luta', span: 'tall' },
  { src: img('atleta-kimono-preto.webp'), alt: 'Atleta faixa branca da ZMT, de kimono preto, pronto para a luta' },
  { src: img('atleta-concentrado-pb.webp'), alt: 'Atleta da ZMT concentrado antes de entrar no tatame, em preto e branco', span: 'tall' },
  { src: img('luta-campeonato.webp'), alt: 'Luta de Jiu-Jitsu em campeonato, com o árbitro acompanhando' },
  { src: img('atleta-kimono-branco-pb.webp'), alt: 'Atleta da ZMT de kimono branco, de olhos fechados, ao lado da equipe', span: 'tall' },
  { src: img('atleta-faixa-roxa-aquecimento.webp'), alt: 'Atleta faixa roxa da ZMT com fones de ouvido antes da luta', span: 'wide' },
  { src: img('atleta-retrato.webp'), alt: 'Retrato de atleta da ZMT olhando para o alto', span: 'tall' },
  { src: img('atleta-pb.webp'), alt: 'Atleta de cabeça baixa em momento de concentração, em preto e branco', span: 'tall' },
]
