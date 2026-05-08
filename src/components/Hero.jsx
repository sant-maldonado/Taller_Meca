import contact from '../data/contact'

function Hero() {
  return (
    <section id="inicio" className="hero-section section-dark">
      <div className="hero-overlay" />
      <div className="container hero-content">
        <p className="eyebrow">Taller Mecanico de Confianza</p>
        <h1>
          Expertos en <span>Reparacion de Automoviles</span>
        </h1>
        <p className="hero-copy">
          Mantenimiento, diagnostico y servicio integral para que tu vehiculo
          este siempre en su mejor estado.
        </p>
        <div className="hero-actions">
          <a
            className="btn btn-primary"
            href={contact.whatsapp.hero}
            target="_blank"
            rel="noreferrer"
          >
            Solicitar Turno
          </a>
          <a className="btn btn-secondary" href="#nosotros">
            Conocenos
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
