"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Preloader from "../components/Preloader"
import { signupUser, resendOtp } from "../api/authApi"
import PasswordToggle from "../components/PasswordToggle"
import { showSuccess } from "../utils/alert"

export default function Signup() {
  const navigate = useNavigate()
  const [step, setStep] = useState("signup") // signup, otp, verify
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [userId, setUserId] = useState("")
  const [otp, setOtp] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSignupSubmit = async (e) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!")
      return
    }

    setLoading(true)

    try {
      const response = await signupUser({
        username: formData.username,
        email: formData.email,
        password: formData.password,
        role: "provider", // Hardcoded role as "customer"
      })

      if (response.success) {
        setUserId(response.data.userId)
        setStep("otp")
        showSuccess(response.message)
      }
    } catch (error) {
      console.error("Signup error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { verifyOtp } = await import("../api/authApi")
      const response = await verifyOtp(userId, otp)

      if (response.success) {
        showSuccess(response.message, () => {
          navigate("/login")
        })
      }
    } catch (error) {
      console.error("OTP verification error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleResendOtp = async () => {
    setLoading(true)

    try {
      // const { resendOtp } = await import("../api/authApi")
      const response = await resendOtp(formData.email)

      if (response.success) {
        showSuccess(response.message)
      }
    } catch (error) {
      console.error("Resend OTP error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Preloader />
      <Header />

      <div className="authentication-area bg-light">
        <div className="container">
          <div className="row min-vh-100 align-items-center">
            <div className="col-12">
              <div className="wrapper shadow-md radius-lg bg-white">
                <div className="row align-items-center">
                  <div className="col-lg-6 bg-primary-light">
                    <div className="content">
                      <div className="svg-image">
                        <img
                          className="lazyload"
                          src="assets/images/placeholder.png"
                          data-src="assets/images/login.svg"
                          alt="Image"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-6">
                    <div className="main-form">
                      <Link to="/" className="icon-link" title="Go back to home">
                        <i className="fal fa-home"></i>
                      </Link>
                      <div className="title">
                        <h3 className="mb-30">{step === "signup" ? "Signup" : "Verify Email"}</h3>
                      </div>

                      {step === "signup" ? (
                        <form onSubmit={handleSignupSubmit}>
                          <div className="row">
                            <div className="col-12">
                              <div className="form-group mb-20">
                                <label htmlFor="userName" className="form-label color-dark">
                                  Username Name<span className="color-red">*</span>
                                </label>
                                <input
                                  type="text"
                                  name="username"
                                  id="userName"
                                  className="form-control"
                                  placeholder="Username"
                                  value={formData.username}
                                  onChange={handleChange}
                                  required
                                />
                              </div>
                            </div>
                            <div className="col-12">
                              <div className="form-group mb-20">
                                <label htmlFor="email" className="form-label color-dark">
                                  Email<span className="color-red">*</span>
                                </label>
                                <input
                                  type="email"
                                  name="email"
                                  id="email"
                                  className="form-control"
                                  placeholder="Your email address"
                                  value={formData.email}
                                  onChange={handleChange}
                                  required
                                />
                              </div>
                            </div>
                            <div className="col-12">
                              <div className="form-group mb-20">
                                <label htmlFor="password3" className="form-label color-dark">
                                  Password<span className="color-red">*</span>
                                </label>
                                <div className="position-relative">
                                  <input
                                    type="password"
                                    name="password"
                                    id="password3"
                                    className="form-control"
                                    placeholder="Enter password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                  />
                                  <PasswordToggle inputId="password3" />
                                </div>
                              </div>
                            </div>
                            <div className="col-12">
                              <div className="form-group mb-20">
                                <label htmlFor="confirmPassword" className="form-label color-dark">
                                  Confirm Password<span className="color-red">*</span>
                                </label>
                                <div className="position-relative">
                                  <input
                                    type="password"
                                    name="confirmPassword"
                                    id="confirmPassword"
                                    className="form-control"
                                    placeholder="Confirm password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                  />
                                  <PasswordToggle inputId="confirmPassword" />
                                </div>
                              </div>
                            </div>
                            <div className="col-12">
                              <div className="custom-checkbox font-sm">
                                <input
                                  className="input-checkbox"
                                  type="checkbox"
                                  name="checkbox"
                                  id="checkbox4"
                                  value=""
                                />
                                <label className="form-check-label" htmlFor="checkbox4">
                                  <span>
                                    {" "}
                                    I agree with Teeno's <Link to="/terms-conditions">Terms & Conditions</Link>
                                  </span>
                                </label>
                              </div>
                            </div>
                          </div>
                          <div className="text-center mt-20">
                            <button
                              className="btn btn-lg btn-primary btn-gradient w-100"
                              type="submit"
                              aria-label="Signup"
                              disabled={loading}
                            >
                              {loading ? "Processing..." : "Signup"}
                            </button>
                            <div className="link font-sm mt-15">
                              Already a member?{" "}
                              <Link to="/login" title="Login Now">
                                Login Now
                              </Link>
                            </div>
                          </div>
                        </form>
                      ) : (
                        <form onSubmit={handleVerifyOtp}>
                          <div className="row">
                            <div className="col-12">
                              <div className="form-group mb-20">
                                <label htmlFor="otpInput" className="form-label color-dark">
                                  Enter OTP<span className="color-red">*</span>
                                </label>
                                <input
                                  type="text"
                                  id="otpInput"
                                  className="form-control"
                                  placeholder="Enter 6 digit OTP"
                                  value={otp}
                                  onChange={(e) => setOtp(e.target.value)}
                                  required
                                />
                              </div>
                            </div>
                          </div>
                          <div className="text-center mt-20">
                            <button
                              className="btn btn-lg btn-primary btn-gradient w-100"
                              type="submit"
                              aria-label="Verify OTP"
                              disabled={loading}
                            >
                              {loading ? "Verifying..." : "Verify OTP"}
                            </button>
                            <div className="link font-sm mt-15">
                              Didn't receive OTP?{" "}
                              <button
                                type="button"
                                onClick={handleResendOtp}
                                disabled={loading}
                                style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}
                              >
                                Resend OTP
                              </button>
                            </div>
                          </div>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
