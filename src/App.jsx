import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import ProviderDashboard from "./pages/ProviderDashboard";
import ProviderAppointments from "./pages/ProviderAppointments";
import ProviderChat from "./pages/ProviderChat";
import ProviderChatDetails from "./pages/ProviderChatDetails";
import AppointmentDetails from "./pages/AppointmentDetails";
import ProviderProfile from "./pages/ProviderProfile";
import MyCalendar from "./pages/MyCalendar";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";

import { ProtectRoute, PrivateRoute } from "./components/ProtectRoute";
import ProviderReviews from "./pages/ProviderReviews";
import ProviderNotifications from "./pages/ProviderNotifications";

function App() {
  return (
    <Router>
      <Routes>
        {/* ================= PUBLIC AUTH ROUTES ================= */}
        <Route
          path="/login"
          element={
            <ProtectRoute>
              <Login />
            </ProtectRoute>
          }
        />

        <Route
          path="/signup"
          element={
            <ProtectRoute>
              <Signup />
            </ProtectRoute>
          }
        />

        <Route
          path="/forgot-password"
          element={
            <ProtectRoute>
              <ForgotPassword />
            </ProtectRoute>
          }
        />

        {/* ================= PRIVATE PROVIDER ROUTES ================= */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <ProviderDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/provider/appointments"
          element={
            <PrivateRoute>
              <ProviderAppointments />
            </PrivateRoute>
          }
        />

        <Route
          path="/appointment-details/:id"
          element={
            <PrivateRoute>
              <AppointmentDetails />
            </PrivateRoute>
          }
        />

        <Route
          path="/provider/chat"
          element={
            <PrivateRoute>
              <ProviderChat />
            </PrivateRoute>
          }
        />
        <Route
          path="/provider/reviews"
          element={
            <PrivateRoute>
              <ProviderReviews />
            </PrivateRoute>
          }
        />
         <Route
          path="/provider/notifications"
          element={
            <PrivateRoute>
              <ProviderNotifications />
            </PrivateRoute>
          }
        />
        <Route
          path="/provider/chat-details/:id"
          element={
            <PrivateRoute>
              <ProviderChatDetails />
            </PrivateRoute>
          }
        />

        <Route
          path="/provider/profile"
          element={
            <PrivateRoute>
              <ProviderProfile />
            </PrivateRoute>
          }
        />

        <Route
          path="/provider/calendar"
          element={
            <PrivateRoute>
              <MyCalendar />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
