"use client"

import { Link, useNavigate } from "react-router-dom"
import { isAuthenticated, logout } from "../api/apiHelper"
 
export default function Header() {
  const navigate = useNavigate()
  const authenticated = isAuthenticated()

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  return (
    <header className="header-area header-2">
      {/* Mobile Menu */}
      <div className="mobile-menu">
        <div className="container">
          <div className="mobile-menu-wrapper"></div>
        </div>
      </div>

      {/* Mobile Responsive Nav */}
      <div className="main-responsive-nav">
        <div className="container">
          <div className="logo">
            <Link to={authenticated ? "/" : "/login"} title="AppointmentHub">
              <img src="/assets/images/logo/logo-2.png" alt="Brand logo" />
            </Link>
          </div>
          <button className="menu-toggler" type="button">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="main-navbar">
        <div className="container">
          <nav className="navbar navbar-expand-lg">
            <Link className="navbar-brand" to={authenticated ? "/" : "/login"} title="AppointmentHub">
              <img src="/assets/images/logo/logo-2.png" alt="Brand Logo" />
            </Link>

            <div className="collapse navbar-collapse">
              {/* <ul id="mainMenu" className="navbar-nav mobile-item mx-auto">
                <li className="nav-item">
                  <Link to={authenticated ? "/" : "/"} className="nav-link">
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/about">
                    About Us
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/services">
                    Services
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/blog">
                    Blog
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/contact">
                    Contact
                  </Link>
                </li>
              </ul> */}
            </div>

            <div className="more-option mobile-item">
              <div className="item">
                {authenticated ? (
                  <button
                    onClick={handleLogout}
                    className="btn btn-md btn-danger rounded-pill btn-gradient icon-start"
                    title="Logout"
                  >
                    <i className="fal fa-sign-out-alt"></i> Logout
                  </button>
                ) : (
                  <Link
                    to="/login"
                    className="btn btn-md btn-primary rounded-pill btn-gradient icon-start"
                    title="Login"
                  >
                    <i className="fal fa-sign-in-alt"></i> Login
                  </Link>
                )}
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
