import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { createOrGetChat } from "../api/chatApi"; // new api

import Header from "../components/Header";
import Footer from "../components/Footer";
import PageTitle from "../components/PageTitle";
import Sidebar from "../components/Sidebar";
import { getBookingById, updateBookingStatus } from "../api/ApointmentApi";
// import { updateBookingStatus } from "../api/ApointmentApi"; // agar use kar rahe ho

export default function AppointmentDetails() {
  const { id } = useParams();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const currentUserId = user.user._id;
  console.log(currentUserId);
  // 🔥 Fetch booking details
  useEffect(() => {
    const fetchBooking = async () => {
      try {
        setLoading(true);

        const res = await getBookingById(id);
        console.log("Booking Response:", res);

        setBooking(res.data); // 👈 important
      } catch (error) {
        console.error("Error fetching booking:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchBooking();
  }, [id]);

  // 🔥 status update (optional)
  const handleStatusChange = async (id, status) => {
    const confirmAction = window.confirm(
      `Are you sure you want to ${status.toLowerCase()} this booking?`,
    );

    if (!confirmAction) return; // ❌ user ne cancel kiya

    try {
      await updateBookingStatus(id, status);

      setBooking((prev) => ({
        ...prev,
        status,
      }));

      alert(`Booking ${status}`);
    } catch (error) {
      console.error(error);
      alert("Failed to update status");
    }
  };

  // 🔥 chat handler

  const handleChatOpen = (otherUserId) => {
    const chatId = [currentUserId, otherUserId].sort().join("_");
    console.log(otherUserId);
    navigate(`/provider/chat-details/${otherUserId}`, {
      state: { otherUserId },
    });
  };
  return (
    <>
      <Header />

      <PageTitle
        title="Appointment Details"
        breadcrumbs={[
          { label: "Home", link: "/" },
          { label: "Appointment Details", active: true },
        ]}
      />

      <div className="user-dashboard pt-100 pb-60">
        <div className="container">
          <div className="row gx-xl-5">
            {/* Sidebar */}
            <div className="col-lg-3">
              <Sidebar />
            </div>

            {/* Main Content */}
            <div className="col-lg-9">
              <div className="user-profile-details mb-30">
                <div className="account-info radius-md">
                  <div className="title pb-2">
                    <h5>Appointment Details</h5>
                  </div>

                  <div className="main-info">
                    {loading ? (
                      <p>Loading...</p>
                    ) : !booking ? (
                      <p>No booking found</p>
                    ) : (
                      <div className="booking-card p-3 border rounded">
                        <div className="row">
                          {/* Image */}
                          <div className="col-lg-4 mb-3">
                            <img
                              src="/assets/images/services/service-4.png"
                              alt="Service"
                              className="img-fluid rounded"
                            />
                          </div>

                          {/* Details */}
                          <div className="col-lg-8">
                            {/* User */}
                            <div className="d-flex align-items-center mb-3">
                              <img
                                src="https://www.bootdey.com/img/Content/avatar/avatar2.png"
                                alt="User"
                                style={{
                                  width: "50px",
                                  height: "50px",
                                  borderRadius: "50%",
                                  marginRight: "10px",
                                }}
                              />

                              <div>
                                <strong>
                                  User Name- {booking.userId?.username || "N/A"}
                                </strong>
                                <p className="mb-0 text-muted">
                                  Email- {booking.userId?.email}
                                </p>
                              </div>

                              {/* 🔥 Push to right */}
                              <button
                                className="btn btn-success btn-sm ms-auto"
                                onClick={() =>
                                  handleChatOpen(booking.userId?._id)
                                }
                              >
                                💬 Chat
                              </button>
                            </div>

                            {/* Service */}
                            <p className="fw-bold mb-2">
                              Service:{" "}
                              {booking.serviceId?.name ||
                                booking.subServiceId?.name ||
                                "-"}
                            </p>

                            {/* Date */}
                            <p className="mb-1">
                              <i className="bi bi-calendar-date me-2"></i>
                              Date:{" "}
                              {new Date(
                                booking.bookingDate,
                              ).toLocaleDateString()}
                            </p>

                            {/* Time */}
                            <p className="mb-1">
                              <i className="bi bi-clock me-2"></i>
                              Time: {booking.startTime} - {booking.endTime}
                            </p>

                            {/* Status */}
                            <p className="mb-1">
                              <strong>Status:</strong>{" "}
                              <span
                                className={
                                  booking.status === "PENDING"
                                    ? "text-warning"
                                    : booking.status === "CONFIRMED"
                                      ? "text-success"
                                      : "text-danger"
                                }
                              >
                                {booking.status}
                              </span>
                            </p>

                            {/* New Customer */}
                            {booking.isNewCustomerBooking && (
                              <p className="text-info">New Customer Booking</p>
                            )}
                          </div>

                          {/* Buttons */}
                          <div className="col-lg-12 mt-3">
                            <button
                              className="btn btn-danger btn-sm me-2"
                              onClick={() =>
                                handleStatusChange(booking._id, "CANCELLED")
                              }
                            >
                              Decline
                            </button>

                            <button
                              className="btn btn-primary btn-sm"
                              onClick={() =>
                                handleStatusChange(booking._id, "CONFIRMED")
                              }
                            >
                              Confirm
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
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
