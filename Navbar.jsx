import React from "react";
import { Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary ">
        <div className="container-fluid ">
          <a className="navbar-brand" href="#">Navbar</a>
          <div className="collapse navbar-collapse " id="navbarNavAltMarkup">
            <div className="navbar-nav gap-5 ms-auto ">
              <NavLink to="/" className="nav-link">Home</NavLink>
              <NavLink to="/about" className="nav-link">About</NavLink>
              <NavLink to="/contact" className="nav-link">Contact</NavLink>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar;