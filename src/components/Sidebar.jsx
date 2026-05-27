import { useLocation, Link } from "react-router-dom"

export default function Sidebar() {
  const location = useLocation()

  const isActive = (path) => (location.pathname === path ? "active" : "")

  return (
    <aside className="widget-area mb-40">
      <div className="widget p-25 radius-md">
        <ul className="links">
          <li>
            <Link to="/" className={isActive("/")}>
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/provider/appointments" className={isActive("/provider/appointments")}>
              Appointments
            </Link>
          </li>
          <li>
            <Link to="/provider/chat" className={isActive("/provider/chat")}>
              Chat
            </Link>
          </li>
          <li>
            <Link to="/provider/reviews" className={isActive("/provider/reviews")}>
              Reviews
            </Link>
          </li>
          <li>
            <Link to="/provider/calendar" className={isActive("/provider/calendar")}>
              My Calendar
            </Link>
          </li>
          <li>
            <Link to="/provider/notifications" className={isActive("/provider/notifications")}>
              Notifications
            </Link>
          </li>
          <li>
            <Link to="/provider/profile" className={isActive("/provider/profile")}>
              Edit Profile
            </Link>
          </li>
        </ul>
      </div>
    </aside>
  )
}
