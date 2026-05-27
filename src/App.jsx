import Nav     from './components/Nav'
import Hero    from './components/Hero'
import About   from './components/About'
import Work    from './components/Work'
import Proof   from './components/Proof'
import Contact from './components/Contact'
import Footer  from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Work />
        <Proof />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
