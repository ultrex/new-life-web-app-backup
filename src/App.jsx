import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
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

function PageWrapper({ children, routeKey }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={routeKey}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.25 }}
        style={{ position: 'relative', zIndex: 0 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

function AppRoutes() {
  const location = useLocation()
  const isLogin = location.pathname === '/login'

  return (
    <>
      <ScrollToTop />
      {!isLogin && <Navbar />}
      <Routes location={location}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/perfil" element={<PageWrapper routeKey="/perfil"><main><ProfilePage /></main></PageWrapper>} />
        <Route path="/" element={<PageWrapper routeKey="/"><main><HomePage /></main></PageWrapper>} />
        <Route path="/nosotros" element={<PageWrapper routeKey="/nosotros"><main><AboutPage /></main></PageWrapper>} />
        <Route path="/predicas" element={<PageWrapper routeKey="/predicas"><main><SermonsPage /></main></PageWrapper>} />
        <Route path="/podcasts" element={<PageWrapper routeKey="/podcasts"><main><PodcastsPage /></main></PageWrapper>} />
        <Route path="/eventos" element={<PageWrapper routeKey="/eventos"><main><EventsPage /></main></PageWrapper>} />
        <Route path="/recursos" element={<PageWrapper routeKey="/recursos"><main><ResourcesPage /></main></PageWrapper>} />
        <Route path="/misioneros" element={<PageWrapper routeKey="/misioneros"><main><MissionariesPage /></main></PageWrapper>} />
        <Route path="/libros" element={<PageWrapper routeKey="/libros"><main><BooksPage /></main></PageWrapper>} />
        <Route path="/servicios" element={<PageWrapper routeKey="/servicios"><main><ServicesPage /></main></PageWrapper>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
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
