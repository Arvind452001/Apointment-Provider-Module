"use client"

import { useState } from "react"

export default function PasswordToggle({ inputId }) {
  const [showPassword, setShowPassword] = useState(false)

  const handleToggle = () => {
    const inputElement = document.getElementById(inputId)
    if (inputElement) {
      if (showPassword) {
        inputElement.setAttribute("type", "password")
      } else {
        inputElement.setAttribute("type", "text")
      }
      setShowPassword(!showPassword)
    }
  }

  return (
    <span className="show-password-field" onClick={handleToggle} style={{ cursor: "pointer" }}>
      <i className={`show-icon ${showPassword ? "active" : ""}`}></i>
    </span>
  )
}
