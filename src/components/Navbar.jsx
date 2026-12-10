import React from 'react'
import { TiTick } from "react-icons/ti";

const Navbar = () => {
  return (
    <nav className="navbar bg-body-tertiary border-bottom">
      <div className="container">
        <span className="navbar-brand d-flex align-items-center gap-2 mb-0">
          <TiTick />
          Todo App
        </span>
      </div>
    </nav>
  )
}

export default Navbar
