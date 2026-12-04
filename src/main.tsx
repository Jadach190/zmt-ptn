import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
// Fontes hospedadas no próprio site (só o subconjunto latino e os pesos usados)
import '@fontsource/barlow-condensed/latin-600.css'
import '@fontsource/barlow-condensed/latin-700.css'
import '@fontsource/barlow-condensed/latin-700-italic.css'
import '@fontsource/manrope/latin-400.css'
import '@fontsource/manrope/latin-600.css'
import '@fontsource/manrope/latin-700.css'
import App from './App'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Em produção o HTML já vem pré-renderizado: o React só “assume” a página.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
