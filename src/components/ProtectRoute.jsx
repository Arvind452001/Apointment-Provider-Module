import { Navigate } from "react-router-dom"
import { getCurrentUser, isAuthenticated } from "../api/apiHelper"
// import { isAuthenticated, getCurrentUser } from "../api/authApi"

export function ProtectRoute({ children }) {
  if (isAuthenticated() && getCurrentUser()) {
    return <Navigate to="/" replace />
  }

  return children
}

export function PrivateRoute({ children }) {
  // Protect dashboard and other private pages
  if (!isAuthenticated() || !getCurrentUser()) {
    return <Navigate to="/login" replace />
  }

  return children
}
