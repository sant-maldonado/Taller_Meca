import contact from '../data/contact'

function About() {
  return (
    <section id="nosotros" className="section section-about">
      <div className="about-overlay" />
      <div className="container about-content">
        <h2>Confia en Profesionales</h2>
        <p>Mas de 20 anos cuidando tu auto con atencion personalizada.</p>
        <a
          className="btn btn-primary"
          href={contact.whatsapp.about}
          target="_blank"
          rel="noreferrer"
        >
          Reserva tu Turno
        </a>
      </div>
    </section>
  )
}

export default About
