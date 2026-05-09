const galleryFiles = ['01.jpeg', '02.avif', '03.jpg','04.avif']

function formatAltFromPath(fileName) {
  const baseName = fileName.replace(/\.[^.]+$/, '') || 'trabajo'
  return baseName.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim()
}

const galleryItems = galleryFiles.map((fileName) => ({
  src: `/fotos/${fileName}`,
  alt: formatAltFromPath(fileName),
}))

function Gallery() {
  return (
    <section id="galeria" className="section">
      <div className="container">
        <h2>Galeria de Trabajos</h2>
        <p className="section-subtitle">
          Algunos de los servicios realizados en nuestro taller.
        </p>
        {galleryItems.length === 0 && (
          <p className="section-subtitle">
            Agrega imagenes en <code>public/fotos</code> y actualiza la lista de archivos.
          </p>
        )}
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
