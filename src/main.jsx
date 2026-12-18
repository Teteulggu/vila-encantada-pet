import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

const el = document.getElementById('root')
if (el.firstChild) {
  hydrateRoot(el, <App />) // build tem HTML pré-renderizado
} else {
  createRoot(el).render(<StrictMode><App /></StrictMode>)
}
