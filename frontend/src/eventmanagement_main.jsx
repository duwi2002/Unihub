import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './eventmanagement_index.css'
import App from './eventmanagement_App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
