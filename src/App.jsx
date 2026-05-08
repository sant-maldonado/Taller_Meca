import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import Contact from './components/Contact'
import WhatsappFloat from './components/WhatsappFloat'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Testimonials />
        <Location />
        <Contact />
      </main>
      <WhatsappFloat />
    </div>
  )
}

export default App
