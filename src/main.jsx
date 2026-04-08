import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client' 
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import Header from './layout/Header.jsx'
import Footer from './layout/Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <App />
        <Footer />
      </div>
    </BrowserRouter>
  </StrictMode>,
)
