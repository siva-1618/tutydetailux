import { Link } from 'react-router-dom'
import './Header.css'  

function Header() {
  return (
    <header className="header">
      <section className="logo">
        <h1>UnTitled</h1>
      </section>
      <nav className="navbar">
        <ul>
          <li><Link to="/home">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/services">Our Services</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
