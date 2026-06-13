import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Heart } from 'lucide-react'

const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/centrocristianonv',
    color: 'hover:text-blue-400',
    svg: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/centrocristianonv19?igsh=MnBrcm44Znd5b2Zy',
    color: 'hover:text-pink-400',
    svg: <><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></>,
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@CCNVChurch',
    color: 'hover:text-red-400',
    svg: <><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></>,
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@iglesiaccnv?_r=1&_t=ZS-95f3EUhcvEA',
    color: 'hover:text-white',
    svg: <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>,
  },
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
              Proclamando el evangelio con amor, fe y esperanza. Una comunidad para toda la familia.
            </p>
            <div className="flex gap-3 mt-5">
              {socialLinks.map(({ svg, label, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center text-white/50 ${color} transition-colors hover:bg-white/20`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {svg}
                  </svg>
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
              <p className="text-white/70 text-sm mt-1">Domingo 10:00 AM · Domingo 12:00 PM</p>
              <p className="text-white/70 text-sm mt-0.5">Miércoles 7:00 PM</p>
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
