import { MotionConfig } from 'framer-motion'
import { About } from './components/About'
import { CallToAction } from './components/CallToAction'
import { Classes } from './components/Classes'
import { Contact } from './components/Contact'
import { Differentials } from './components/Differentials'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-ink"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Classes />
        <Differentials />
        <Gallery />
        <CallToAction />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
