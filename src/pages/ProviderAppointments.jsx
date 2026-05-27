import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";
import PageTitle from "../components/PageTitle";
import { getAllBooking } from "../api/ApointmentApi";

export default function ProviderAppointments() {
  const [activeTab, setActiveTab] = useState("pending");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // 🔥 Fetch all bookings
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await getAllBooking();
        console.log(res?.data);
        setBookings(res?.data || []);
      } catch (error) {
        console.error("Error fetching bookings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 🔥 Filter data
  const upcomingAppointments = bookings.filter(
    (b) => new Date(b.bookingDate) >= new Date(),
  );

  const pendingAppointments = bookings.filter((b) => b.status === "PENDING");

  // 🔥 Card Component
  const AppointmentCard = ({ booking }) => (
    <div className="booking-card">
      <div className="row">
        <div className="col-lg-4">
          {/* 🔥 Static image */}
          <img
            src="/assets/images/services/service-6.png"
            className="booking-img"
            alt="Service"
          />
        </div>

        <div className="col-lg-8">
          <p className="mb-1">
            <img
              src="https://www.bootdey.com/img/Content/avatar/avatar2.png"
              style={{ width: "50px", height: "50px", borderRadius: "100%" }}
              alt="User"
            />{" "}
            {booking.userId?.name}
          </p>

          <div className="mt-2">
            <p className="mb-1">
              <i className="bi bi-calendar-date me-2"></i>
              {new Date(booking.bookingDate).toLocaleDateString()}
            </p>

            <p className="mb-1">
              <i className="bi bi-clock me-2"></i>
              {new Date(booking.bookingDate).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>

            <p className="fw-bold">Service: {booking.serviceId?.name}</p>
          </div>

          <button
            className="btn btn-sm btn-primary rounded mt-2"
            onClick={() => navigate(`/appointment-details/${booking._id}`)}
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <Header />

      <PageTitle
        title="Appointments"
        breadcrumbs={[
          { label: "Home", link: "/" },
          { label: "Appointments", active: true },
        ]}
      />

      <div className="user-dashboard pt-100 pb-60">
        <div className="container">
          <div className="row gx-xl-5">
            <div className="col-lg-3">
              <Sidebar />
            </div>

            <div className="col-lg-9">
              <style>{`
                .booking-card {
                  background: #fff;
                  border-radius: 20px;
                  padding: 20px;
                  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
                  margin-bottom: 20px;
                }
                .booking-img {
                  width: 100%;
                  border-radius: 16px;
                  height: 160px;
                  object-fit: cover;
                }
                .nav-tabs .nav-link.active {
                  border-bottom: 3px solid #00c4cc !important;
                  font-weight: 600;
                  color: #00c4cc;
                }
                .nav-tabs .nav-link {
                  color: #888;
                  font-size: 16px;
                }
              `}</style>

              <div className="user-profile-details mb-30">
                <div className="account-info radius-md">
                  <div className="title pb-0">
                    <h5>Appointments List</h5>
                  </div>

                  <div className="main-info">
                    <ul className="nav nav-tabs mb-4">
                      <li className="nav-item">
                        <button
                          className={`nav-link ${activeTab === "pending" ? "active" : ""}`}
                          onClick={() => setActiveTab("pending")}
                        >
                          Pending
                        </button>
                      </li>

                      <li className="nav-item">
                        <button
                          className={`nav-link ${activeTab === "upcoming" ? "active" : ""}`}
                          onClick={() => setActiveTab("upcoming")}
                        >
                          Upcoming
                        </button>
                      </li>
                    </ul>

                    {/* 🔥 CONTENT */}
                    <div className="tab-content">
                      {loading ? (
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      ) : activeTab === "upcoming" ? (
                        upcomingAppointments.length === 0 ? (
                          <p>No upcoming bookings</p>
                        ) : (
                          upcomingAppointments.map((b) => (
                            <AppointmentCard key={b._id} booking={b} />
                          ))
                        )
                      ) : pendingAppointments.length === 0 ? (
                        <p>No pending bookings</p>
                      ) : (
                        pendingAppointments.map((b) => (
                          <AppointmentCard key={b._id} booking={b} />
                        ))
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
    </>
  );
}
