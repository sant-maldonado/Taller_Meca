const navItems = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#testimonios', label: 'Testimonios' },
  { href: '#ubicacion', label: 'Ubicacion' },
  { href: '#contacto', label: 'Contacto' },
]

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <a className="brand" href="#inicio" aria-label="Ir al inicio">
          <span className="brand-icon" aria-hidden="true">
            🔧
          </span>
          <span>
            <strong>Taller Damian</strong>
            {/* <small>Autoservicio</small> */}
          </span>
        </a>

        <nav aria-label="Navegacion principal">
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
