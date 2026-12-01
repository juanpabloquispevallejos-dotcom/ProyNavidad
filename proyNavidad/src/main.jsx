import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Estructura from './Estructura.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Estructura />
  </StrictMode>,
)
