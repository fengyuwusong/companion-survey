import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { VibeKanbanWebCompanion } from 'vibe-kanban-web-companion'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename="/companion-survey">
      <App />
      <VibeKanbanWebCompanion />
    </BrowserRouter>
  </StrictMode>,
)
