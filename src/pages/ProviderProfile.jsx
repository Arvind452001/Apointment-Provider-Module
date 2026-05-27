"use client"

import { useState } from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Sidebar from "../components/Sidebar"
import PageTitle from "../components/PageTitle"

export default function ProviderProfile() {
  const [imagePreview, setImagePreview] = useState("https://www.bootdey.com/img/Content/avatar/avatar5.png")
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "",
    country: "America",
    gender: "",
    address: "",
  })

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  return (
    <>
      <Header />
      <PageTitle
        title="Edit Profile"
        breadcrumbs={[
          { label: "Home", link: "/" },
          { label: "Edit Profile", active: true },
        ]}
      />

      <div className="user-dashboard pt-100 pb-60">
        <div className="container">
          <div className="row gx-xl-5">
            <div className="col-lg-3">
              <Sidebar />
            </div>

            <div className="col-lg-9">
              <div className="user-profile-details mb-40">
                <div className="account-info radius-md">
                  <div className="title">
                    <h4>Edit Profile</h4>
                  </div>
                  <div className="edit-info-area">
                    <form onSubmit={handleSubmit}>
                      <div className="upload-img">
                        <div className="file-upload-area">
                          <div className="file-edit">
                            <input type="file" id="imageUpload" onChange={handleImageChange} accept="image/*" />
                            <label htmlFor="imageUpload"></label>
                          </div>
                          <div className="file-preview">
                            <div
                              id="imagePreview"
                              className="bg-img"
                              style={{
                                backgroundImage: `url(${imagePreview})`,
                                height: "200px",
                                backgroundSize: "cover",
                              }}
                            ></div>
                          </div>
                        </div>
                        <div id="errorMsg"></div>
                      </div>

                      <div className="row">
                        <div className="col-lg-6">
                          <div className="form-group mb-30">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="First Name"
                              name="firstName"
                              onChange={handleChange}
                              required
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-group mb-30">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Last Name"
                              name="lastName"
                              onChange={handleChange}
                              required
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-group mb-30">
                            <input
                              type="email"
                              className="form-control"
                              placeholder="Email"
                              name="email"
                              onChange={handleChange}
                              required
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-group mb-30">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Phone"
                              name="phone"
                              onChange={handleChange}
                              required
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-group mb-30">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="City"
                              name="city"
                              onChange={handleChange}
                              required
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-group mb-30">
                            <select
                              className="form-control"
                              name="country"
                              onChange={handleChange}
                              value={formData.country}
                            >
                              <option value="America">America</option>
                              <option value="England">England</option>
                              <option value="Italy">Italy</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="custom-checkbox mb-30">
                            <input
                              className="input-checkbox"
                              type="checkbox"
                              name="gender"
                              id="checkbox3"
                              value="Male"
                              onChange={handleChange}
                            />
                            <label className="form-check-label" htmlFor="checkbox3">
                              <span>Male</span>
                            </label>
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="custom-radio mb-30">
                            <input
                              className="input-radio"
                              type="radio"
                              name="gender"
                              id="radio3"
                              value="Female"
                              onChange={handleChange}
                            />
                            <label className="form-radio-label" htmlFor="radio3">
                              <span>Female</span>
                            </label>
                          </div>
                        </div>
                        <div className="col-lg-12">
                          <div className="form-group mb-30">
                            <textarea
                              name="address"
                              className="form-control"
                              placeholder="Address"
                              onChange={handleChange}
                            ></textarea>
                          </div>
                        </div>
                        <div className="col-lg-12 mb-15">
                          <div className="form-button">
                            <button
                              type="submit"
                              className="btn btn-lg btn-primary btn-gradient"
                              title="Update Profile"
                            >
                              Update Profile
                            </button>
                          </div>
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

      <Footer />
    </>
  )
}
