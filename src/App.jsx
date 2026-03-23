import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LoginPage from './pages/LoginPage'
import ProfilePage from './pages/ProfilePage'
import HomePage from './pages/HomePage'
import SermonsPage from './pages/SermonsPage'
import PodcastsPage from './pages/PodcastsPage'
import EventsPage from './pages/EventsPage'
import ResourcesPage from './pages/ResourcesPage'
import MissionariesPage from './pages/MissionariesPage'
import BooksPage from './pages/BooksPage'
import ServicesPage from './pages/ServicesPage'
import AboutPage from './pages/AboutPage'

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  )
}

function AppRoutes() {
  const location = useLocation()
  const isLogin = location.pathname === '/login'

  return (
    <>
      {!isLogin && <Navbar />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/perfil" element={<PageWrapper><main><ProfilePage /></main></PageWrapper>} />
          <Route path="/" element={<PageWrapper><main><HomePage /></main></PageWrapper>} />
          <Route path="/nosotros" element={<PageWrapper><main><AboutPage /></main></PageWrapper>} />
          <Route path="/predicas" element={<PageWrapper><main><SermonsPage /></main></PageWrapper>} />
          <Route path="/podcasts" element={<PageWrapper><main><PodcastsPage /></main></PageWrapper>} />
          <Route path="/eventos" element={<PageWrapper><main><EventsPage /></main></PageWrapper>} />
          <Route path="/recursos" element={<PageWrapper><main><ResourcesPage /></main></PageWrapper>} />
          <Route path="/misioneros" element={<PageWrapper><main><MissionariesPage /></main></PageWrapper>} />
          <Route path="/libros" element={<PageWrapper><main><BooksPage /></main></PageWrapper>} />
          <Route path="/servicios" element={<PageWrapper><main><ServicesPage /></main></PageWrapper>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
      {!isLogin && <Footer />}
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}
