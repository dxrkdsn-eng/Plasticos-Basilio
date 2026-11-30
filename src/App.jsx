import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Catalog from './components/Catalog.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { useProducts } from './lib/useProducts.js'

export default function App() {
  const products = useProducts()
  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <Hero products={products} />
        <Catalog products={products} />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
