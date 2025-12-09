import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ManagerAdmin } from './UI/Admin/ManagerAdmin.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    {/* <ManagerAdmin></ManagerAdmin> */}
  </StrictMode>,
)
