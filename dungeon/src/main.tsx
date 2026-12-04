import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import './index.css'
import GamePage from './game/GamePage'
import DevLayout from './dev/DevLayout'
import DevPage from './dev/DevPage'
import SandboxPage from './dev/sandbox/SandboxPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* basename: no GitHub Pages o app vive em /dungeon/dist/ */}
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Routes>
        <Route path="/" element={<GamePage />} />
        <Route path="/dev" element={<DevLayout />}>
          <Route index element={<DevPage />} />
          <Route path="sandbox" element={<SandboxPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
