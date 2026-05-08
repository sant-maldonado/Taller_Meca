import contact from '../data/contact'

function Contact() {
  return (
    <section id="contacto" className="section contact-section section-dark">
      <div className="container contact-grid">
        <div>
          <h2>Solicita tu Turno</h2>
          <p>
            Escribinos y te respondemos rapido para coordinar el mejor horario.
          </p>
        </div>
        <div className="contact-actions">
          <a
            className="btn btn-primary"
            href={contact.whatsapp.contact}
            target="_blank"
            rel="noreferrer"
          >
            Escribir por WhatsApp
          </a>
          <a className="btn btn-secondary" href={contact.phoneTelLink}>
            Llamar ahora
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
