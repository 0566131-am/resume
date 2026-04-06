import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MyProfile from './MyProfile.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MyProfile />
  </StrictMode>,
)