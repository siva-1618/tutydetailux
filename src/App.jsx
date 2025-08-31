import { Routes, Route } from "react-router-dom"
import Header from "./components/Header"  
import Hero from "./components/Hero"
import Feature from "./components/Feature"
import About from "./components/About"

// Example page components (later you can move them into /pages folder)
function Home() {
  return <h2>Home Page</h2>
}


function OurServices() {   // ✅ fixed spelling (was "OurServies")
  return <h2>Our Services Page</h2>
}

function Contact() {
  return <h2>Contact Page</h2>
}

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/home" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<OurServices />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Feature/>
      <About/>
    </>
  )
}

export default App
