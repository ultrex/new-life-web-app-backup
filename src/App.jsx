import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { AuthProvider, useAuth } from './context/AuthContext'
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
import EsperanzaPage from './pages/EsperanzaPage'
import EsperanzaDetallePage from './pages/EsperanzaDetallePage'
import CelulasPage from './pages/CelulasPage'
import CelulaDetallePage from './pages/CelulaDetallePage'
import BooksPage from './pages/BooksPage'
import ServicesPage from './pages/ServicesPage'
import LoQueCreemosPage from './pages/LoQueCreemosPage'
import HistoriaPage from './pages/HistoriaPage'
import PastoresPage from './pages/PastoresPage'
import MinisteriosPage from './pages/MinisteriosPage'
import MisionesPage from './pages/MisionesPage'
import MisioneroDetallePage from './pages/MisioneroDetallePage'
import PredicaDetallePage from './pages/PredicaDetallePage'
import PodcastDetallePage from './pages/PodcastDetallePage'
import PrivacidadPage from './pages/PrivacidadPage'
import EventoPasadoDetallePage from './pages/EventoPasadoDetallePage'

function ProtectedRoute({ children }) {
  const { user, initializing } = useAuth()
  if (initializing) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-4 border-primary-200 border-t-primary-500 animate-spin" />
    </div>
  )
  return user ? children : <Navigate to="/login" replace />
}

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
        <Route path="/perfil" element={<ProtectedRoute><PageWrapper routeKey="/perfil"><main><ProfilePage /></main></PageWrapper></ProtectedRoute>} />
        <Route path="/" element={<PageWrapper routeKey="/"><main><HomePage /></main></PageWrapper>} />
        <Route path="/nosotros" element={<Navigate to="/nosotros/quienes-somos" replace />} />
        <Route path="/nosotros/quienes-somos" element={<PageWrapper routeKey="/nosotros/quienes-somos"><main><LoQueCreemosPage /></main></PageWrapper>} />
        <Route path="/nosotros/historia" element={<PageWrapper routeKey="/nosotros/historia"><main><HistoriaPage /></main></PageWrapper>} />
        <Route path="/nosotros/pastores" element={<PageWrapper routeKey="/nosotros/pastores"><main><PastoresPage /></main></PageWrapper>} />
        <Route path="/nosotros/ministerios" element={<PageWrapper routeKey="/nosotros/ministerios"><main><MinisteriosPage /></main></PageWrapper>} />
        <Route path="/predicas" element={<PageWrapper routeKey="/predicas"><main><SermonsPage /></main></PageWrapper>} />
        <Route path="/predicas/:id" element={<PageWrapper routeKey="/predica-detalle"><main><PredicaDetallePage /></main></PageWrapper>} />
        <Route path="/podcasts" element={<PageWrapper routeKey="/podcasts"><main><PodcastsPage /></main></PageWrapper>} />
        <Route path="/podcasts/:id" element={<PageWrapper routeKey="/podcast-detalle"><main><PodcastDetallePage /></main></PageWrapper>} />
        <Route path="/eventos" element={<PageWrapper routeKey="/eventos"><main><EventsPage /></main></PageWrapper>} />
        <Route path="/eventos/:id" element={<PageWrapper routeKey="/evento-detalle"><main><EventoPasadoDetallePage /></main></PageWrapper>} />
        <Route path="/recursos" element={<PageWrapper routeKey="/recursos"><main><ResourcesPage /></main></PageWrapper>} />
        <Route path="/esperanza" element={<PageWrapper routeKey="/esperanza"><main><EsperanzaPage /></main></PageWrapper>} />
        <Route path="/esperanza/:id" element={<PageWrapper routeKey="/esperanza-detalle"><main><EsperanzaDetallePage /></main></PageWrapper>} />
        <Route path="/celulas" element={<PageWrapper routeKey="/celulas"><main><CelulasPage /></main></PageWrapper>} />
        <Route path="/celulas/:id" element={<PageWrapper routeKey="/celula-detalle"><main><CelulaDetallePage /></main></PageWrapper>} />
        <Route path="/libros" element={<PageWrapper routeKey="/libros"><main><BooksPage /></main></PageWrapper>} />
        <Route path="/servicios" element={<PageWrapper routeKey="/servicios"><main><ServicesPage /></main></PageWrapper>} />
        <Route path="/misiones" element={<PageWrapper routeKey="/misiones"><main><MisionesPage /></main></PageWrapper>} />
        <Route path="/misiones/:id" element={<PageWrapper routeKey="/misiones-detalle"><main><MisioneroDetallePage /></main></PageWrapper>} />
        <Route path="/privacidad" element={<PageWrapper routeKey="/privacidad"><main><PrivacidadPage /></main></PageWrapper>} />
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
