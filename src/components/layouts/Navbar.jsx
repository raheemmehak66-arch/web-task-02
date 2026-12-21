import { NavLink } from 'react-router'

function Navbar() {
  return (
    <nav className="navbar">
      <span className="logo">WebTech</span>
      <div className="links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
    </nav>
  )
}

export default Navbar