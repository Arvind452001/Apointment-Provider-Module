import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";
import PageTitle from "../components/PageTitle";

export default function ProviderNotifications() {
  const [notifications, setNotifications] = useState([]);

  // 🔥 Dummy data
  useEffect(() => {
    const dummyData = [
      {
        id: 1,
        message: "New booking received",
        type: "booking",
        isRead: false,
        createdAt: "2026-04-13T10:00:00",
      },
      {
        id: 2,
        message: "Booking confirmed successfully",
        type: "success",
        isRead: true,
        createdAt: "2026-04-12T14:30:00",
      },
      {
        id: 3,
        message: "Customer cancelled the booking",
        type: "cancel",
        isRead: false,
        createdAt: "2026-04-11T09:15:00",
      },
    ];

    setNotifications(dummyData);
  }, []);

  // 🔥 Mark as read
  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, isRead: true } : n
      )
    );
  };

  // 🔥 Icon based on type
  const getIcon = (type) => {
    switch (type) {
      case "booking":
        return "📅";
      case "success":
        return "✅";
      case "cancel":
        return "❌";
      default:
        return "🔔";
    }
  };

  return (
    <>
      <Header />

      <PageTitle
        title="Notifications"
        breadcrumbs={[
          { label: "Home", link: "/" },
          { label: "Notifications", active: true },
        ]}
      />

      <div className="user-dashboard pt-100 pb-60">
        <div className="container">
          <div className="row">
            {/* Sidebar */}
            <div className="col-lg-3">
              <Sidebar />
            </div>

            {/* Main */}
            <div className="col-lg-9">
              <div className="account-info radius-md">
                <div className="title mb-3 d-flex justify-content-between">
                  <h5>Notifications</h5>
                </div>

                {/* 🔥 List */}
                {notifications.length === 0 ? (
                  <p>No notifications</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-3 mb-2 rounded border d-flex justify-content-between align-items-center ${
                        n.isRead ? "bg-light" : "bg-white"
                      }`}
                      style={{
                        borderLeft: n.isRead
                          ? "4px solid #ccc"
                          : "4px solid #0d6efd",
                      }}
                    >
                      <div className="d-flex align-items-center gap-3">
                        <span style={{ fontSize: "20px" }}>
                          {getIcon(n.type)}
                        </span>

                        <div>
                          <p className="mb-1">{n.message}</p>

                          <small className="text-muted">
                            {new Date(
                              n.createdAt
                            ).toLocaleString()}
                          </small>
                        </div>
                      </div>

                      {/* {!n.isRead && (
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => markAsRead(n.id)}
                        >
                          Mark as read
                        </button>
                      )} */}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}