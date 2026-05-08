const phoneDisplay = '3415944958'
const phoneE164 = '5493415944958'

const buildWhatsappLink = (message) =>
  `https://wa.me/${phoneE164}?text=${encodeURIComponent(message)}`

const contact = {
  phoneDisplay,
  phoneE164,
  phoneTelLink: `tel:+${phoneE164}`,
  whatsapp: {
    hero: buildWhatsappLink(
      'Hola, quiero consultar por un turno en el taller.'
    ),
    about: buildWhatsappLink('Hola, quiero reservar un turno.'),
    contact: buildWhatsappLink(
      'Hola, necesito informacion sobre un servicio.'
    ),
    floating: buildWhatsappLink('Hola, quiero hacer una consulta.'),
  },
}

export default contact
