import About from '../../components/About/about'
import Contact from '../../components/Contact/contact'
import CV from '../../components/CV/cv'
import Hero from '../../components/Hero/hero'
import Navbar from '../../components/Navbar/Navbar'
import Services from '../../components/Services/Services'
import Projects from '../../components/Projects/Projects'
import Certificates from '../../components/Certificates/Certificates'
import Footer from '../../components/Footer/Footer'

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
        <Certificates />
        <CV />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default Home
