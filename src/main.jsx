import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { TimelineProvider } from './context/TimelineContext.jsx'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <TimelineProvider>
        <App />
      </TimelineProvider>
    </BrowserRouter>
  </React.StrictMode>
)
