import contact from '../data/contact'

function Location() {
  return (
    <section id="ubicacion" className="section location-section">
      <div className="container location-grid">
        <article className="location-card">
          <h2>Contactanos</h2>
          <p>
            <strong>Direccion:</strong> Calle Falsa 123, Ciudad
          </p>
          <p>
            <strong>Horario:</strong> Lunes a Viernes 8:00 - 18:00
          </p>
          <p>
            <strong>Sabados:</strong> 9:00 - 13:00
          </p>
          <p>
            <strong>Telefono:</strong> {contact.phoneDisplay}
          </p>
        </article>

        <article className="location-card map-card">
          <h3>Ubicacion del Taller</h3>
          <iframe
            title="Mapa del taller"
            loading="lazy"
            src="https://www.google.com/maps?q=Buenos%20Aires&output=embed"
          />
        </article>
      </div>
    </section>
  )
}

export default Location
