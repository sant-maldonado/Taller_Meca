const services = [
  {
    icon: '🧰',
    title: 'Diagnostico y Reparacion',
    description: 'Escaneo computarizado y soluciones mecanicas integrales.',
  },
  {
    icon: '🛠️',
    title: 'Mecanica Rapida',
    description: 'Cambio de aceite, frenos, filtros y mantenimiento express.',
  },
  {
    icon: '⚙️',
    title: 'Alineacion y Balanceo',
    description: 'Correccion de ruedas para un manejo mas seguro y estable.',
  },
  {
    icon: '📋',
    title: 'Revision Completa',
    description: 'Chequeo preventivo antes de viajes o verificaciones tecnicas.',
  },
]

function Services() {
  return (
    <section id="servicios" className="section section-services section-dark">
      <div className="container">
        <h2>Nuestros Servicios</h2>
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <span className="service-icon" aria-hidden="true">
                {service.icon}
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
