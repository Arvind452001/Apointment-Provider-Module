"use client"

import { useEffect } from "react"

export default function Footer() {
  useEffect(() => {
    document.getElementById("footerYear").textContent = new Date().getFullYear()
  }, [])

  return (
    <footer className="bg-black text-light pt-5 pb-4">
      <div className="container">
        <div className="row gy-4">
          {/* Brand */}
          <div className="col-lg-3 col-md-6">
            <h5 className="text-white fw-bold mb-3">APPOINTMENT HUB</h5>
            <p className="text-white">
              Smart online appointment system for clinics, salons and consultants. Book, manage and grow your business —
              all in one dashboard.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h6 className="text-white fw-semibold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-white text-decoration-none d-block mb-2">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none d-block mb-2">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none d-block mb-2">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none d-block mb-2">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="col-lg-2 col-md-6">
            <h6 className="text-white fw-semibold mb-3">Resources</h6>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-white text-decoration-none d-block mb-2">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none d-block mb-2">
                  Docs
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none d-block mb-2">
                  API
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none d-block mb-2">
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="col-lg-2 col-md-6">
            <h6 className="text-white fw-semibold mb-3">Legal</h6>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-white text-decoration-none d-block mb-2">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none d-block mb-2">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none d-block mb-2">
                  Cookies
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-lg-3 col-md-6">
            <h6 className="text-white fw-semibold mb-3">Subscription</h6>
            <form>
              <div className="input-group">
                <input type="email" className="form-control form-control-sm" placeholder="Email" />
                <button className="btn btn-primary btn-sm" type="submit">
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>

        <hr className="border-secondary my-4" />

        <div className="d-flex justify-content-between flex-wrap text-white small">
          <div>
            © <span id="footerYear"></span> AppointmentHub. All rights reserved.
          </div>
          <div>
            <a href="#" className="text-white text-decoration-none me-3">
              Facebook
            </a>
            <a href="#" className="text-white text-decoration-none me-3">
              LinkedIn
            </a>
            <a href="#" className="text-muted text-decoration-none">
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
