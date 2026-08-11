import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { SeasonProvider } from './context/SeasonContext'
import { AuthProvider } from './context/AuthContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SeasonProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </SeasonProvider>
  </StrictMode>,
)
