import contact from '../data/contact'

function WhatsappFloat() {
  return (
    <a
      className="whatsapp-float"
      href={contact.whatsapp.floating}
      target="_blank"
      rel="noreferrer"
      aria-label="Abrir chat de WhatsApp"
    >
      <span aria-hidden="true">💬</span>
      WhatsApp
    </a>
  )
}

export default WhatsappFloat
