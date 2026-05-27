import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";
import PageTitle from "../components/PageTitle";
import { getAllBooking, getTodaysBooking } from "../api/ApointmentApi";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";

export default function ProviderDashboard() {
  const [allBookings, setAllBookings] = useState([]);
  const [todayBookings, setTodayBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  // 🔥 Fetch Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        // ✅ await use karo
        const allRes = await getAllBooking();
        const todayRes = await getTodaysBooking();

        console.log("All:", allRes);
        console.log("Today:", todayRes);

        setAllBookings(allRes?.data || []);
        setTodayBookings(todayRes?.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  // 🔥 Next Appointment Logic
  const getNextAppointment = () => {
    if (!allBookings.length) return "N/A";

    const upcoming = allBookings
      .filter((b) => new Date(b.bookingDate) > new Date())
      .sort((a, b) => new Date(a.bookingDate) - new Date(b.bookingDate));

    if (upcoming.length === 0) return "N/A";

    return new Date(upcoming[0].bookingDate).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <>
      <Header />

      <PageTitle
        title="Dashboard"
        breadcrumbs={[
          { label: "Home", link: "/" },
          { label: "Dashboard", active: true },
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
                .card {
                  box-shadow: 0px 0px 20px 0px rgba(76, 87, 125, 0.1);
                }
                .pending {
                  color: orange;
                  font-weight: 600;
                }
                .complete {
                  color: green;
                  font-weight: 600;
                }
              `}</style>

              {/* 🔥 ERROR */}
              {error && (
                <div className="alert alert-danger text-center">{error}</div>
              )}

              {/* 🔥 CARDS */}
              <div className="user-profile-details mb-30">
                <div className="title pb-0">
                  <h5>Dashboard</h5>
                </div>

                <div className="row">
                  <div className="col-lg-4">
                    <div className="card booking-card">
                      <div className="card-body text-center">
                        <h6>Appointments Today</h6>
                        <p>
                          {loading ? (
                            <span
                              className="spinner-border spinner-border-sm"
                              role="status"
                              aria-hidden="true"
                            ></span>
                          ) : (
                            todayBookings.length
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-4">
                    <div className="card booking-card">
                      <div className="card-body text-center">
                        <h6>Total Appointment</h6>
                        <p>
                          {loading ? (
                            <span
                              className="spinner-border spinner-border-sm"
                              role="status"
                              aria-hidden="true"
                            ></span>
                          ) : (
                            allBookings.length
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-4">
                    <div className="card booking-card">
                      <div className="card-body text-center">
                        <h6>Next Appointment</h6>
                        <p>
                          {loading ? (
                            <span
                              className="spinner-border spinner-border-sm"
                              role="status"
                              aria-hidden="true"
                            ></span>
                          ) : (
                            getNextAppointment()
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 🔥 TABLE */}
              <div className="account-info radius-md mb-40">
                <div className="title">
                  <div className="d-flex justify-content-between">
                    <h6>Recent Appointments</h6>
                  </div>
                </div>

                <div className="main-info">
                  <div className="main-table">
                    <div className="table-responsive">
                      <table className="table table-striped w-100">
                        <thead>
                          <tr>
                            <th>#</th>
                            <th>Service</th>
                            <th>User</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Action</th>
                          </tr>
                        </thead>

                        <tbody>
                          {loading ? (
                            <tr>
                              <td colSpan="6" className="text-center">
                                <Loader />
                              </td>
                            </tr>
                          ) : allBookings.length === 0 ? (
                            <tr>
                              <td colSpan="6" className="text-center">
                                No bookings found
                              </td>
                            </tr>
                          ) : (
                            todayBookings.slice(0, 7).map((booking, index) => (
                              <tr key={booking._id}>
                                <td>{index + 1}</td>

                                {/* ✅ Service */}
                                <td>
                                  {booking.subServiceId?.name ||
                                    booking.serviceId?.name ||
                                    "-"}
                                </td>

                                {/* ✅ User */}
                                <td>{booking.userId?.username || "-"}</td>

                                {/* ✅ Date */}
                                <td>
                                  {new Date(
                                    booking.bookingDate,
                                  ).toLocaleDateString()}
                                </td>

                                {/* ✅ Status */}
                                <td>
                                  <span
                                    className={
                                      booking.status === "PENDING"
                                        ? "pending"
                                        : booking.status === "CONFIRMED"
                                          ? "complete"
                                          : "text-danger"
                                    }
                                  >
                                    {booking.status}
                                  </span>
                                </td>

                                {/* ✅ Action */}
                                <td>
                                  <button
                                    className="btn btn-sm btn-primary"
                                    onClick={() =>
                                      navigate(
                                        `/appointment-details/${booking._id}`,
                                      )
                                    }
                                  >
                                    Details
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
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
