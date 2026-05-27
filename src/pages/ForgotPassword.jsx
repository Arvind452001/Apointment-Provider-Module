"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Preloader from "../components/Preloader"
import PasswordToggle from "../components/PasswordToggle"
import { forgotPassword, verifyResetOtp, resetPassword } from "../api/authApi"
import { showSuccess } from "../utils/alert"

export default function ForgotPassword() {
  const navigate = useNavigate()
  const [step, setStep] = useState("email") // email, otp, reset
  const [email, setEmail] = useState("")
  const [userId, setUserId] = useState("")
  const [otp, setOtp] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleForgotSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await forgotPassword(email)

      if (response.success) {
        setUserId(response.data.userId)
        setStep("otp")
        showSuccess(response.message)
      }
    } catch (error) {
      console.error("Forgot password error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyResetOtp = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await verifyResetOtp(userId, otp)

      if (response.success) {
        setStep("reset")
        showSuccess(response.message)
      }
    } catch (error) {
      console.error("OTP verification error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleResetPassword = async (e) => {
    e.preventDefault()

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!")
      return
    }

    setLoading(true)

    try {
      const response = await resetPassword(userId, newPassword, confirmPassword)

      if (response.success) {
        showSuccess(response.message, () => {
          navigate("/login")
        })
      }
    } catch (error) {
      console.error("Reset password error:", error)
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
                        <h3 className="mb-30">
                          {step === "email" && "Forgot Password"}
                          {step === "otp" && "Verify OTP"}
                          {step === "reset" && "Reset Password"}
                        </h3>
                      </div>

                      {step === "email" && (
                        <form onSubmit={handleForgotSubmit}>
                          <div className="row">
                            <div className="col-12">
                              <div className="form-group mb-20">
                                <label htmlFor="emailInput" className="form-label color-dark">
                                  Email<span className="color-red">*</span>
                                </label>
                                <input
                                  type="email"
                                  id="emailInput"
                                  className="form-control"
                                  placeholder="Enter your email"
                                  value={email}
                                  onChange={(e) => setEmail(e.target.value)}
                                  required
                                />
                              </div>
                            </div>
                          </div>
                          <div className="text-center mt-20">
                            <button
                              className="btn btn-lg btn-primary btn-gradient w-100"
                              type="submit"
                              aria-label="Send OTP"
                              disabled={loading}
                            >
                              {loading ? "Sending..." : "Send OTP"}
                            </button>
                            <div className="link font-sm mt-15">
                              Back to{" "}
                              <Link to="/login" title="Login">
                                Login
                              </Link>
                            </div>
                          </div>
                        </form>
                      )}

                      {step === "otp" && (
                        <form onSubmit={handleVerifyResetOtp}>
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
                          </div>
                        </form>
                      )}

                      {step === "reset" && (
                        <form onSubmit={handleResetPassword}>
                          <div className="row">
                            <div className="col-12">
                              <div className="form-group mb-20">
                                <label htmlFor="newPassword" className="form-label color-dark">
                                  New Password<span className="color-red">*</span>
                                </label>
                                <div className="position-relative">
                                  <input
                                    type="password"
                                    id="newPassword"
                                    className="form-control"
                                    placeholder="Enter new password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    required
                                  />
                                  <PasswordToggle inputId="newPassword" />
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
                                    id="confirmPassword"
                                    className="form-control"
                                    placeholder="Confirm password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                  />
                                  <PasswordToggle inputId="confirmPassword" />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="text-center mt-20">
                            <button
                              className="btn btn-lg btn-primary btn-gradient w-100"
                              type="submit"
                              aria-label="Reset Password"
                              disabled={loading}
                            >
                              {loading ? "Resetting..." : "Reset Password"}
                            </button>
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
