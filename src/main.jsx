import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { MotionSetting } from './lib/motionSetting'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <MotionSetting>
        <App />
      </MotionSetting>
    </BrowserRouter>
  </React.StrictMode>
)
