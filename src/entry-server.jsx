import { renderToString } from 'react-dom/server'
import App from './App.jsx'

// Chamado por scripts/prerender.mjs depois do `vite build`:
// o HTML sai pronto no dist/ (spec §9.2: preço e FAQ sem depender de JS).
export function render() {
  return renderToString(<App />)
}
