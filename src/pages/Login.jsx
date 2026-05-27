"use client";

import { useState } from "react";
import PasswordToggle from "../components/PasswordToggle";

import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Preloader from "../components/Preloader";
import { loginUser } from "../api/authApi";
import { showError, showSuccess } from "../utils/alert";

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "", // Changed from username to email
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await loginUser({
        email: formData.email,
        password: formData.password,
        role: "provider",
      });

      if (response?.success) {
        showSuccess(response.message, () => {
          navigate("/");
        });
      } else {
        // API success false ho to bhi handle karo
        showError(response?.message || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);

      // interceptor already error show karega,
      // but fallback safe hai
      showError(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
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
                          src="/assets/images/placeholder.png"
                          data-src="/assets/images/login.svg"
                          alt="Login"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-6">
                    <div className="main-form">
                      <Link
                        to="/"
                        className="icon-link"
                        title="Go back to home"
                        target="_self"
                      >
                        <i className="fal fa-home"></i>
                      </Link>
                      <div className="title">
                        <h3 className="mb-30">Login</h3>
                      </div>
                      <form onSubmit={handleSubmit}>
                        <div className="row">
                          <div className="col-12">
                            <div className="form-group mb-20">
                              <label
                                htmlFor="email"
                                className="form-label color-dark"
                              >
                                Email<span className="color-red">*</span>{" "}
                                {/* Changed label from Username to Email */}
                              </label>
                              <input
                                type="email"
                                name="email"
                                id="email"
                                className="form-control"
                                placeholder="Enter your email address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                              />
                            </div>
                          </div>
                          <div className="col-12">
                            <div className="form-group mb-20">
                              <label
                                htmlFor="password"
                                className="form-label color-dark"
                              >
                                Password<span className="color-red">*</span>
                              </label>
                              <div className="position-relative">
                                <input
                                  type="password"
                                  name="password"
                                  id="password"
                                  className="form-control"
                                  placeholder="Enter password"
                                  value={formData.password}
                                  onChange={handleChange}
                                  required
                                />
                                <PasswordToggle inputId="password" />
                              </div>
                            </div>
                          </div>
                          <div className="col-12">
                            <div className="custom-checkbox mb-10 font-sm">
                              <input
                                className="input-checkbox"
                                type="checkbox"
                                name="checkbox"
                                id="checkbox4"
                              />
                              <label
                                className="form-check-label"
                                htmlFor="checkbox4"
                              >
                                <span>
                                  {" "}
                                  I agree with Teeno's{" "}
                                  <Link to="/terms-conditions">
                                    Terms & Conditions
                                  </Link>
                                </span>
                              </label>
                            </div>
                            <div className="custom-checkbox mb-10 font-sm">
                              <input
                                className="input-checkbox"
                                type="checkbox"
                                name="checkbox"
                                id="checkbox5"
                              />
                              <label
                                className="form-check-label"
                                htmlFor="checkbox5"
                              >
                                <span>
                                  I'd like being informed about latest news and
                                  tips
                                </span>
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className="text-center mt-10 mb-15">
                          <button
                            className="btn btn-lg btn-primary btn-gradient w-100"
                            type="submit"
                            aria-label="Login"
                            disabled={loading}
                          >
                            {loading ? "Logging in..." : "Login"}
                          </button>
                        </div>

                        <div className="alternate-signup-box">
                          <h6>OR</h6>
                          <div className="btn-group gap-4">
                            <button
                              className="google-btn align-items-center text-white"
                              type="button"
                            >
                              <i className="bx bxl-google"></i>{" "}
                              <span>Login With Google</span>
                            </button>
                            <button
                              className="facebook-btn align-items-center text-white"
                              type="button"
                            >
                              <i className="bx bxl-facebook"></i> Login With
                              Facebook
                            </button>
                          </div>
                        </div>
                        <div className="d-flex justify-content-between flex-wrap gap-2">
                          <div className="link font-sm">
                            <Link to="/forget-password" title="Forgot Password">
                              Forgot password?
                            </Link>
                          </div>
                          <div className="link font-sm">
                            Don't have an account?{" "}
                            <Link to="/signup" title="Go Signup" target="_self">
                              Click Here
                            </Link>{" "}
                            to Signup
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Login;
