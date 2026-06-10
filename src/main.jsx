// main.jsx ou main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// ←←← ADICIONA ESSAS DUAS LINHAS AQUI
import AOS from 'aos'
import 'aos/dist/aos.css'

// Inicializa o AOS assim que a página carrega
AOS.init({
  duration: 800,     // tempo da animação (em ms)
  easing: 'ease',    // tipo de suavidade
  once: true,        // anima só uma vez (recomendado)
  offset: 100,       // começa um pouco antes de entrar na tela
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)