import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'  
import { BrowserRouter } from 'react-router-dom'
import Header from './layout/Header.jsx'
import Footer from './layout/Footer.jsx'
import AppRouter from './routes/AppRouter.jsx'
import { Provider } from 'react-redux'
import { store } from './redux/store.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Provider store={store}>
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <AppRouter />
        <Footer />
      </div>
    </Provider>
    </BrowserRouter>
  </StrictMode>,
)
