import contact from '../data/contact'

function Location() {
  return (
    <section id="ubicacion" className="section location-section">
      <div className="container location-grid">
        <article className="location-card">
          <h2>Contactanos</h2>
          <p>
            <strong>Direccion:</strong> Cochabamba 3476, Ciudad Rosario
          </p>
          <p>
            <strong>Horario:</strong> Lunes a Viernes 8:30 - 17:00 hs
          </p>
          <p>
            <strong>Instagram:</strong> <a href="https://www.instagram.com/taller.damian/" target="_blank" rel="noreferrer">taller.damian</a>
          </p>
          <p>
            <strong>Email:</strong> taller.damian@gmail.com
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
            src="https://www.google.com/maps?q=Rosario,+Santa+Fe,+Argentina&output=embed"   
          />
        </article>
      </div>
    </section>
  )
}

export default Location
