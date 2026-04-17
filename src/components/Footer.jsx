import { Link } from 'react-router-dom'
import { Facebook, Instagram, Youtube, Twitter, MapPin, Phone, Mail, Heart } from 'lucide-react'

const socialLinks = [
  { icon: Facebook, label: 'Facebook', href: '#', color: 'hover:text-blue-400' },
  { icon: Instagram, label: 'Instagram', href: '#', color: 'hover:text-pink-400' },
  { icon: Youtube, label: 'YouTube', href: '#', color: 'hover:text-red-400' },
  { icon: Twitter, label: 'X / Twitter', href: '#', color: 'hover:text-sky-400' },
]

const footerLinks = [
  { label: 'Inicio', to: '/' },
  { label: 'Lo que creemos', to: '/nosotros/quienes-somos' },
  { label: 'Historia', to: '/nosotros/historia' },
  { label: 'Pastores', to: '/nosotros/pastores' },
  { label: 'Ministerios', to: '/nosotros/ministerios' },
  { label: 'Prédicas', to: '/predicas' },
  { label: 'Podcasts', to: '/podcasts' },
  { label: 'Eventos', to: '/eventos' },
  { label: 'Recursos', to: '/recursos' },
  { label: 'Misiones', to: '/misiones' },
  { label: 'Servicios', to: '/servicios' },
]

export default function Footer() {
  return (
    <footer style={{ background: 'linear-gradient(160deg, #0A3342 0%, #104D5E 50%, #1A5944 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt="Nueva Vida" className="w-12 h-12 rounded-xl object-cover shadow-lg" />
              <div>
                <p className="text-white/50 text-xs uppercase tracking-widest">Centro Cristiano</p>
                <p className="font-serif font-bold text-xl"
                   style={{ backgroundImage: 'linear-gradient(135deg, #35B8D8, #3BAD8A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  Nueva Vida
                </p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              42 años proclamando el evangelio con amor, fe y esperanza. Una comunidad para toda la familia.
            </p>
            <div className="flex gap-3 mt-5">
              {socialLinks.map(({ icon: Icon, label, href, color }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className={`w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center text-white/50 ${color} transition-colors hover:bg-white/20`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-semibold text-white/80 mb-4 text-sm uppercase tracking-widest">Navegación</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-white/50 hover:text-accent-400 text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="font-semibold text-white/80 mb-4 text-sm uppercase tracking-widest">Encuéntranos</p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary-400 flex-shrink-0 mt-0.5" />
                <p className="text-white/50 text-sm">Medina del Campo, esquina con Calle Ronda 313,<br />Lomas de Zapopan, 45130 Zapopan, Jalisco</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary-400 flex-shrink-0" />
                <p className="text-white/50 text-sm">+52 (81) 1234-5678</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary-400 flex-shrink-0" />
                <p className="text-white/50 text-sm">contacto@iglesianuevavidamx.org</p>
              </div>
            </div>
            <div className="mt-4 p-3 bg-white/5 rounded-xl border border-white/10">
              <p className="text-white/40 text-xs font-medium uppercase tracking-wide">Cultos</p>
              <p className="text-white/70 text-sm mt-1">Domingo 10:00 AM · Domingo 12:00 AM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Centro Cristiano Nueva Vida. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacidad" className="text-white/30 hover:text-white/60 text-xs transition-colors">
              Aviso de Privacidad
            </Link>
            <p className="text-white/30 text-xs flex items-center gap-1">
              Hecho con <Heart className="w-3 h-3 text-red-400" /> para la gloria de Dios
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
