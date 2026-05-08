const galleryItems = [
  {
    src: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=80',
    alt: 'Mecanico revisando motor en taller',
  },
  {
    src: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=900&q=80',
    alt: 'Auto en elevador durante reparacion',
  },
  {
    src: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80',
    alt: 'Detalle de rueda durante alineacion',
  },
]

function Gallery() {
  return (
    <section id="galeria" className="section">
      <div className="container">
        <h2>Galeria de Trabajos</h2>
        <p className="section-subtitle">
          Algunos de los servicios realizados en nuestro taller.
        </p>
        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <figure key={item.src} className="gallery-card">
              <img src={item.src} alt={item.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
