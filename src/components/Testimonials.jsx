const testimonials = [
  {
    author: 'Mariana P.',
    quote:
      'Me resolvieron una falla electrica en el dia. Atencion clara y muy profesional.',
  },
  {
    author: 'Lucas R.',
    quote:
      'Excelente servicio. Me explicaron todo antes de reparar y cumplieron los tiempos.',
  },
  {
    author: 'Carlos M.',
    quote:
      'Hace anos llevo mi auto y siempre responden con honestidad y buen precio.',
  },
]

function Testimonials() {
  return (
    <section id="testimonios" className="section section-dark">
      <div className="container">
        <h2>Lo que dicen nuestros clientes</h2>
        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <blockquote className="testimonial-card" key={item.author}>
              <p>"{item.quote}"</p>
              <cite>{item.author}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
