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
    icon: '🛞',
    title: 'Ventas de Neumaticos',
    description: 'Ventas y colocacion de neumaticos, calidad japonesa.',
  },
  {
    icon: '🚗', 
    title: 'Lavadero',
    description: 'Lavado, aspirado y pulido de autos y motos.',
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
