import { motion } from 'framer-motion'
import { Shield } from 'lucide-react'

const sections = [
  {
    titulo: '1. Identidad del Responsable',
    contenido: `Centro Cristiano Nueva Vida (en adelante "la Iglesia") es una organización religiosa de carácter evangélico cristiano, con domicilio en Medina del Campo, esquina con Calle Ronda 313, Lomas de Zapopan, 45130 Zapopan, Jalisco, México. Como ministerio comprometido con el evangelio de Jesucristo, reconocemos la importancia de tratar con respeto y responsabilidad la información personal de quienes forman parte de nuestra comunidad.`,
  },
  {
    titulo: '2. Datos Personales que Recopilamos',
    contenido: `Al crear una cuenta en nuestra plataforma digital recopilamos la siguiente información personal:\n\n• Nombre y apellido\n• Dirección de correo electrónico\n• Contraseña (almacenada de forma cifrada; nunca en texto plano)\n• Número de teléfono (opcional)\n• Fecha de nacimiento (opcional)\n• Cómo se enteró de nuestra iglesia (opcional)\n\nAdicional y de forma voluntaria, el usuario puede registrar información sobre su caminar de fe:\n\n• Si es miembro activo de la iglesia\n• Si asiste regularmente a los cultos\n• Si ha sido bautizado\n• Si ha completado un programa de discipulado\n\nNo recopilamos dirección postal, datos financieros, bancarios ni de tarjetas de crédito a través de este sitio web.`,
  },
  {
    titulo: '3. Finalidad del Tratamiento de Datos',
    contenido: `La información personal recopilada es utilizada exclusivamente con los siguientes fines:\n\n• Crear y gestionar la cuenta del usuario dentro de la plataforma\n• Permitir el acceso personalizado a contenido ministerial: prédicas, podcasts, eventos y recursos bíblicos\n• Facilitar el seguimiento pastoral y el acompañamiento espiritual por parte de los líderes de la iglesia\n• Coordinar la participación en grupos de células, ministerios y proyectos de servicio\n• Informar sobre actividades, eventos, retiros y programas de misiones ("Esperanza para la Ciudad")\n• Dar respuesta a solicitudes, peticiones de oración o consultas enviadas a través de nuestros canales\n\nNo utilizamos sus datos con fines comerciales, publicitarios ni los cedemos a terceros ajenos a la iglesia.`,
  },
  {
    titulo: '4. Fundamento Ministerial y Compromiso Ético',
    contenido: `Centro Cristiano Nueva Vida opera bajo los principios bíblicos de integridad, respeto a la dignidad humana y amor al prójimo (Mateo 22:39). Consideramos que la información personal que usted comparte con nosotros es un acto de confianza, y nos comprometemos a honrarla. Tratamos sus datos únicamente en el marco de nuestra misión: proclamar el evangelio de Jesucristo y servir a nuestra comunidad con amor.`,
  },
  {
    titulo: '5. Sesiones y Tecnologías de Autenticación',
    contenido: `Este sitio web utiliza tokens de sesión (JWT) almacenados en cookies seguras con el único propósito de mantener la sesión del usuario activa. Estas cookies son estrictamente necesarias para el funcionamiento de la plataforma y no se utilizan con fines de seguimiento publicitario.\n\nLas sesiones se registran en nuestros servidores para permitir la gestión de accesos y el cierre de sesión remoto. No compartimos información de navegación ni de sesión con terceros.`,
  },
  {
    titulo: '6. Contenido de Terceros',
    contenido: `Nuestro sitio integra contenido externo de las siguientes plataformas, las cuales pueden generar sus propias cookies o registros de acceso de acuerdo con sus propias políticas de privacidad, ajenas a nuestra organización:\n\n• YouTube (Google LLC): reproductores de prédicas y podcasts en video\n• Spotify AB: reproductores de episodios de podcast en audio\n• Google Maps: vínculos externos a ubicaciones de eventos\n\nRecomendamos revisar las políticas de privacidad de cada plataforma para conocer cómo tratan su información.`,
  },
  {
    titulo: '7. Derechos ARCO',
    contenido: `De conformidad con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) de México, usted tiene derecho a:\n\n• Acceso: conocer qué datos personales tenemos sobre usted\n• Rectificación: corregir datos inexactos o incompletos directamente desde su perfil en la plataforma\n• Cancelación: solicitar la eliminación de su cuenta y datos asociados\n• Oposición: oponerse al uso de sus datos para fines específicos\n\nPara ejercer estos derechos, puede actualizar su información desde la sección "Mi perfil" o contactarnos directamente a través de los medios indicados al final de este aviso. Atenderemos su solicitud en un plazo no mayor a 20 días hábiles.`,
  },
  {
    titulo: '8. Transferencia de Datos',
    contenido: `Centro Cristiano Nueva Vida no vende, alquila ni comparte su información personal con terceros con fines comerciales. Únicamente podremos compartir información con:\n\n• Líderes pastorales y de ministerio dentro de la iglesia, en el marco del acompañamiento espiritual\n• Organizaciones misioneras afiliadas, exclusivamente en el contexto de proyectos misioneros previamente informados\n• Autoridades competentes, cuando la ley así lo requiera\n\nEn todos los casos, la transferencia se realizará bajo estrictos compromisos de confidencialidad.`,
  },
  {
    titulo: '9. Seguridad de la Información',
    contenido: `Implementamos medidas técnicas y administrativas para proteger su información personal, entre ellas:\n\n• Las contraseñas se almacenan cifradas mediante algoritmos de hash seguros (bcrypt); ningún miembro del equipo puede acceder a su contraseña en texto claro\n• La comunicación entre el navegador y nuestros servidores se realiza mediante conexiones cifradas (HTTPS)\n• El acceso a los datos de usuarios está restringido al personal pastoral y administrativo autorizado\n• Los servidores cuentan con medidas de control de acceso y monitoreo\n\nA pesar de estas medidas, ningún sistema es completamente infalible. En caso de una brecha de seguridad que afecte sus datos, le notificaremos oportunamente conforme a la ley.`,
  },
  {
    titulo: '10. Menores de Edad',
    contenido: `Nuestro sitio web es de acceso general; sin embargo, el registro de cuenta está orientado a personas mayores de 13 años. Cuando recopilamos datos de menores en el contexto de nuestros ministerios presenciales (Iglesia Infantil, Ministerio de Jóvenes Adolescentes, células juveniles), lo hacemos con el conocimiento y consentimiento de sus padres o tutores legales.`,
  },
  {
    titulo: '11. Cambios a Este Aviso',
    contenido: `Centro Cristiano Nueva Vida se reserva el derecho de actualizar o modificar el presente Aviso de Privacidad en cualquier momento. Cualquier cambio relevante será comunicado a nuestra comunidad a través de los canales oficiales de la iglesia (sitio web, redes sociales o comunicados pastorales). La versión vigente siempre estará disponible en este sitio.`,
  },
  {
    titulo: '12. Contacto',
    contenido: `Si tiene preguntas, inquietudes o desea ejercer sus derechos sobre sus datos personales, puede comunicarse con nosotros a través de los medios de contacto que encontrará en la parte inferior de este sitio (pie de página), donde se indica nuestra dirección, teléfono y correo electrónico institucional.`,
    esContacto: true,
  },
]

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section
        className="relative pt-28 pb-20 text-white overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A3342 0%, #176A7F 45%, #1A5944 100%)' }}
      >
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />
        <div className="absolute -right-24 top-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-15"
          style={{ background: 'radial-gradient(circle, #35B8D8, transparent)' }} />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 badge bg-white/10 border border-white/20 text-white/70 mb-6 px-4 py-2">
              <Shield className="w-3.5 h-3.5" />
              Transparencia y confianza
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-4">
              Aviso de Privacidad
            </h1>
            <p className="text-white/60 text-base leading-relaxed max-w-xl">
              Centro Cristiano Nueva Vida — Última actualización: mayo de 2026
            </p>
          </motion.div>
        </div>

        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#ffffff"/>
          </svg>
        </div>
      </section>

      {/* Contenido */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12 p-6 rounded-2xl border border-primary-100"
            style={{ background: 'linear-gradient(135deg, #f0f9ff, #e8f7f2)' }}
          >
            <p className="text-primary-800 text-sm leading-relaxed">
              En Centro Cristiano Nueva Vida valoramos profundamente la confianza que cada persona deposita en nuestra comunidad. Este Aviso de Privacidad describe cómo recopilamos, usamos y protegemos su información personal, en cumplimiento con la legislación mexicana vigente y los principios bíblicos de integridad y respeto a la dignidad humana.
            </p>
          </motion.div>

          {/* Secciones */}
          <div className="space-y-10">
            {sections.map((sec, i) => (
              <motion.div
                key={sec.titulo}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
              >
                <h2 className="font-serif text-lg font-bold text-primary-800 mb-3">{sec.titulo}</h2>
                <div className="h-0.5 w-10 rounded-full mb-4" style={{ background: 'linear-gradient(90deg, #35B8D8, #3BAD8A)' }} />

                {!sec.esContacto && (
                  <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{sec.contenido}</p>
                )}

                {sec.esContacto && (
                  <p className="text-gray-600 text-sm leading-relaxed">{sec.contenido}</p>
                )}
              </motion.div>
            ))}
          </div>

          {/* Nota final */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-14 pt-8 border-t border-gray-100 text-center"
          >
            <p className="text-gray-400 text-xs leading-relaxed max-w-md mx-auto">
              "Hagan todo con amor." — 1 Corintios 16:14<br />
              Este aviso refleja nuestro compromiso de servir a cada persona con integridad y respeto.
            </p>
          </motion.div>

        </div>
      </section>
    </div>
  )
}
