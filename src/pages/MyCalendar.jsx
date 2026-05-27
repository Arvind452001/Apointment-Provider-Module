"use client";

import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";
import PageTitle from "../components/PageTitle";
import {
  blockTimeApi,
  createAvailabilityApi,
  deleteBlockTime,
  getAllBlockTimes,
  getProviderAvailability,
  updateAvailabilityApi,
  updateBlockTime,
} from "../api/AvalibilityApi";
import { toggleOnlineStatusApi } from "./../api/AvalibilityApi";

export default function MyCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [showWeeklyModal, setShowWeeklyModal] = useState(false);
  const [editingDay, setEditingDay] = useState(null);
  const [editData, setEditData] = useState({
    start: "",
    end: "",
    enabled: true,
  });

  const [blockList, setBlockList] = useState([]);
  const [editingBlock, setEditingBlock] = useState(null);
  const [availability, setAvailability] = useState(null);
  const [blockData, setBlockData] = useState({
    date: "",
    startTime: "",
    endTime: "",
    reason: "",
  });
  const [weeklySchedule, setWeeklySchedule] = useState({
    Monday: { active: true, start: "09:00", end: "17:00" },
    Tuesday: { active: true, start: "09:00", end: "17:00" },
    Wednesday: { active: true, start: "09:00", end: "17:00" },
    Thursday: { active: true, start: "09:00", end: "17:00" },
    Friday: { active: true, start: "09:00", end: "17:00" },
    Saturday: { active: false, start: "09:00", end: "17:00" },
    Sunday: { active: false, start: "09:00", end: "17:00" },
  });

  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month, year) => {
    return new Date(year, month, 1).getDay();
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
    const days = [];

    // Empty days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`}></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(
        <div
          key={day}
          className={`date ${selectedDate === day ? "actives" : ""}`}
          onClick={() => setSelectedDate(day)}
        >
          {day}
        </div>,
      );
    }

    return days;
  };

  const handleMonthChange = (direction) => {
    let newMonth = currentMonth + direction;
    let newYear = currentYear;

    if (newMonth > 11) {
      newMonth = 0;
      newYear++;
    } else if (newMonth < 0) {
      newMonth = 11;
      newYear--;
    }

    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
  };

  const handleBlockSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        date: blockData.date,
        startTime: blockData.startTime,
        endTime: blockData.endTime,
        reason: blockData.reason,
        isRecurring: false,
        recurringDays: [],
      };

      // ✅ FIX HERE
      const user = JSON.parse(localStorage.getItem("user"));
      const providerId = user.user._id;
      console.log("mmmmmmmm", providerId);
      let res; // ✅ FIX (scope)
      if (!providerId) {
        alert("Provider not found. Please login again.");
        return;
      }

      console.log("providerId:", providerId);
      if (editingBlock) {
        res = await updateBlockTime(providerId, editingBlock._id, payload);
      } else {
        res = await blockTimeApi(providerId, payload);
      }

      setEditingBlock(null);
      fetchBlocks();

      console.log("Block time saved:", res);

      // reset
      setBlockData({
        date: "",
        startTime: "",
        endTime: "",
        reason: "",
      });

      setShowBlockModal(false);

      alert("Time blocked successfully ✅");
    } catch (error) {
      console.error(error);
      alert(error.message || "Failed to block time");
    }
  };

  const handleWeeklySubmit = async (e) => {
    e.preventDefault();

    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const providerId = user.user._id;

      // 🔥 convert object → array
      const weeklyArray = Object.keys(weeklySchedule).map((day) => ({
        day,
        enabled: weeklySchedule[day].active,
        start: weeklySchedule[day].start,
        end: weeklySchedule[day].end,
      }));

      const payload = {
        isOnlineAvailable: true,
        weeklySchedule: weeklyArray,
      };

      let res;

      // ✅ CONDITION (IMPORTANT)
      if (availability && availability._id) {
        // 👉 UPDATE API
        res = await updateAvailabilityApi(providerId, payload);
        console.log("Updated:", res);
      } else {
        // 👉 CREATE API
        res = await createAvailabilityApi(providerId, payload);
        console.log("Created:", res);
      }

      fetchAvailability(); // refresh

      setShowWeeklyModal(false);

      alert(
        availability
          ? "Availability updated successfully ✅"
          : "Availability created successfully ✅",
      );
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed");
    }
  };

  const handleWeeklyChange = (day, field, value) => {
    setWeeklySchedule((prev) => ({
      ...prev,
      [day]: { ...prev[day], [field]: value },
    }));
  };

  const toggleDayActive = (day) => {
    setWeeklySchedule((prev) => ({
      ...prev,
      [day]: { ...prev[day], active: !prev[day].active },
    }));
  };

  const monthName = new Date(currentYear, currentMonth).toLocaleString(
    "default",
    {
      month: "long",
      year: "numeric",
    },
  );

  const timeOptions = [];
  for (let h = 0; h < 24; h++) {
    const hour = h < 10 ? `0${h}` : h;
    timeOptions.push(`${hour}:00`);
  }

  useEffect(() => {
    fetchBlocks();
    fetchAvailability();
  }, []);

  const fetchBlocks = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const providerId = user.user._id;

      const res = await getAllBlockTimes(providerId);
      setBlockList(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this block?")) return;

    try {
      await deleteBlockTime(id);
      fetchBlocks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (block) => {
    setEditingBlock(block);

    setBlockData({
      date: block.date.split("T")[0],
      startTime: block.startTime,
      endTime: block.endTime,
      reason: block.reason || "",
    });

    setShowBlockModal(true);
  };

  useEffect(() => {
    fetchAvailability();
  }, []);
  // ================Availability======================//
  const fetchAvailability = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const providerId = user.user._id;

      const res = await getProviderAvailability(providerId);
      setAvailability(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenUpdateModal = () => {
    if (!availability) return;

    const formatted = {};

    availability.weeklySchedule.forEach((d) => {
      formatted[d.day] = {
        active: d.enabled,
        start: d.start,
        end: d.end,
      };
    });

    setWeeklySchedule(formatted);
    setShowWeeklyModal(true);
  };
  //=================================//
  const handleToggleStatus = async () => {
    try {
      // instant UI update
      setAvailability((prev) => ({
        ...prev,
        isOnlineAvailable: !prev.isOnlineAvailable,
      }));

      const user = JSON.parse(localStorage.getItem("user"));
      const providerId = user.user._id;

      await toggleOnlineStatusApi(providerId);

      fetchAvailability();
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <>
      <Header />
      <PageTitle
        title="My Calendar"
        breadcrumbs={[
          { label: "Home", link: "/" },
          { label: "My Calendar", active: true },
        ]}
      />

      <div className="user-dashboard pt-100 pb-60">
        <div className="container">
          <div className="row gx-xl-5">
            <div className="col-lg-3">
              <Sidebar />
            </div>
            {/* //==================== Calender==============// */}
            <div className="col-lg-9">
              <div className="user-profile-details mb-40">
                <div className="account-info radius-md">
                  <div className="title pb-0">
                    <h5>My Calendar</h5>
                  </div>

                  <div className="edit-info-area">
                    <style>{`
                      .app {
                        max-width: 420px;
                        margin: 30px auto;
                        background: #fff;
                        border-radius: 20px;
                        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
                        overflow: hidden;
                      }

                      .calendar {
                        padding: 15px;
                      }

                      .month {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        margin-bottom: 10px;
                      }

                      .month button {
                        background: none;
                        border: none;
                        font-size: 20px;
                        cursor: pointer;
                      }

                      .days {
                        display: grid;
                        grid-template-columns: repeat(7, 1fr);
                        text-align: center;
                        font-size: 13px;
                        color: #888;
                      }

                      .dates {
                        display: grid;
                        grid-template-columns: repeat(7, 1fr);
                        gap: 5px;
                        margin-top: 10px;
                      }

                      .date {
                        padding: 10px;
                        text-align: center;
                        border-radius: 10px;
                        cursor: pointer;
                        transition: background-color 0.3s;
                      }

                      .date:hover {
                        background: #eafcff;
                      }

                      .date.actives {
                        background: #00bcd4;
                        color: #fff;
                      }

                      .buttons {
                        padding: 15px;
                      }

                      .btn {
                        width: 100%;
                        padding: 12px;
                        border-radius: 25px;
                        border: none;
                        margin: 8px 0;
                        font-size: 15px;
                        cursor: pointer;
                      }

                      .primary {
                        background: #00bcd4;
                        color: #fff;
                      }

                      .outline {
                        background: #fff;
                        border: 2px solid #00bcd4;
                        color: #00bcd4;
                      }

                      .modal {
                        position: fixed;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        background: rgba(0, 0, 0, 0.5);
                        display: none;
                        align-items: center;
                        justify-content: center;
                        z-index: 999;
                      }

                      .modal.active {
                        display: flex;
                      }

                      .modal-box {
                        background: #fff;
                        width: 90%;
                        max-width: 380px;
                        border-radius: 20px;
                        padding: 20px;
                        animation: scale 0.2s;
                      }

                      @keyframes scale {
                        from {
                          transform: scale(0.8);
                        }
                        to {
                          transform: scale(1);
                        }
                      }

                      .modal h3 {
                        text-align: center;
                        margin-bottom: 5px;
                      }

                      .modal p {
                        text-align: center;
                        font-size: 13px;
                        color: #777;
                        margin-bottom: 15px;
                      }

                      .toggle {
                        width: 40px;
                        height: 20px;
                        background: #ccc;
                        border-radius: 20px;
                        position: relative;
                        cursor: pointer;
                        border: none;
                        padding: 0;
                      }

                      .toggle span {
                        width: 18px;
                        height: 18px;
                        background: #fff;
                        position: absolute;
                        top: 1px;
                        left: 1px;
                        border-radius: 50%;
                        transition: 0.3s;
                      }

                      .toggle.active {
                        background: #00bcd4;
                      }

                      .toggle.active span {
                        left: 21px;
                      }

                      .week-item {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        margin-bottom: 12px;
                        gap: 10px;
                      }

                      .day {
                        width: 80px;
                        font-size: 13px;
                        color: #555;
                      }

                      .time {
                        display: flex;
                        align-items: center;
                        gap: 5px;
                        font-size: 12px;
                      }

                      .time select {
                        padding: 5px;
                        border: 1px solid #ddd;
                        border-radius: 5px;
                        font-size: 12px;
                      }
                    `}</style>

                    <div className="app">
                      {/* Calendar Section */}
                      <div className="calendar">
                        <div className="month">
                          <button onClick={() => handleMonthChange(-1)}>
                            ‹
                          </button>
                          <h5>{monthName}</h5>
                          <button onClick={() => handleMonthChange(1)}>
                            ›
                          </button>
                        </div>

                        <div className="days">
                          {[
                            "Sun",
                            "Mon",
                            "Tue",
                            "Wed",
                            "Thu",
                            "Fri",
                            "Sat",
                          ].map((day) => (
                            <div key={day}>{day}</div>
                          ))}
                        </div>

                        <div className="dates">{renderCalendar()}</div>
                      </div>

                      {/* Buttons Section */}
                      <div className="buttons">
                        <button
                          className="btn primary"
                          onClick={() => setShowBlockModal(true)}
                        >
                          Add Break / Block Time
                        </button>
                        <button
                          className="btn outline"
                          onClick={() => setShowWeeklyModal(true)}
                        >
                          Set Weekly Schedule
                        </button>
                      </div>
                    </div>

                    {/* Block Time Modal */}
                    <div className={`modal ${showBlockModal ? "active" : ""}`}>
                      <div className="modal-box">
                        <h3>Block Time</h3>
                        <p>Block time when you're unavailable</p>
                        <form onSubmit={handleBlockSubmit}>
                          <div className="form-group mb-2">
                            <label>Date</label>
                            <input
                              type="date"
                              className="form-control"
                              value={blockData.date}
                              onChange={(e) =>
                                setBlockData({
                                  ...blockData,
                                  date: e.target.value,
                                })
                              }
                              required
                            />
                          </div>
                          <div className="form-group mb-2">
                            <label>Start Time</label>
                            <input
                              type="time"
                              className="form-control"
                              value={blockData.startTime}
                              onChange={(e) =>
                                setBlockData({
                                  ...blockData,
                                  startTime: e.target.value,
                                })
                              }
                              required
                            />
                          </div>
                          <div className="form-group mb-2">
                            <label>End Time</label>
                            <input
                              type="time"
                              className="form-control"
                              value={blockData.endTime}
                              onChange={(e) =>
                                setBlockData({
                                  ...blockData,
                                  endTime: e.target.value,
                                })
                              }
                              required
                            />
                          </div>
                          <div className="form-group mb-2">
                            <label>Reason</label>
                            <input
                              type="text"
                              placeholder="Reason (optional)"
                              className="form-control"
                              value={blockData.reason}
                              onChange={(e) =>
                                setBlockData({
                                  ...blockData,
                                  reason: e.target.value,
                                })
                              }
                            />
                          </div>
                          <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ width: "100%" }}
                          >
                            Save Blocked Time
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary"
                            style={{ width: "100%" }}
                            onClick={() => setShowBlockModal(false)}
                          >
                            Cancel
                          </button>
                        </form>
                      </div>
                    </div>

                    {/* Weekly Schedule Modal */}
                    <div className={`modal ${showWeeklyModal ? "active" : ""}`}>
                      <div className="modal-box">
                        <h3>Weekly Schedule</h3>
                        <p>
                          Set your recurring working hours for
                          <br />
                          each day of the week
                        </p>
                        <form onSubmit={handleWeeklySubmit}>
                          {Object.keys(weeklySchedule).map((day) => (
                            <div key={day} className="week-item">
                              <div className="day">{day}</div>
                              <button
                                type="button"
                                className={`toggle ${weeklySchedule[day].active ? "active" : ""}`}
                                onClick={() => toggleDayActive(day)}
                              >
                                <span></span>
                              </button>
                              <div className="time">
                                <select
                                  value={weeklySchedule[day].start}
                                  onChange={(e) =>
                                    handleWeeklyChange(
                                      day,
                                      "start",
                                      e.target.value,
                                    )
                                  }
                                >
                                  {timeOptions.map((time) => (
                                    <option key={time} value={time}>
                                      {time}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div className="time">
                                <select
                                  value={weeklySchedule[day].end}
                                  onChange={(e) =>
                                    handleWeeklyChange(
                                      day,
                                      "end",
                                      e.target.value,
                                    )
                                  }
                                >
                                  {timeOptions.map((time) => (
                                    <option key={time} value={time}>
                                      {time}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>
                          ))}
                          <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ width: "100%" }}
                          >
                            Save Weekly Schedule
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary"
                            style={{ width: "100%" }}
                            onClick={() => setShowWeeklyModal(false)}
                          >
                            Cancel
                          </button>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* //==================== BLocked Time Table==============// */}
            <div className="mt-4">
              <h5>Blocked Day/Time List</h5>

              <table className="table table-bordered mt-2">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Day</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Reason</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {blockList.map((b, i) => {
                    const d = new Date(b.date);

                    return (
                      <tr key={b._id}>
                        <td>{i + 1}</td>

                        <td>
                          {d.toLocaleDateString("en-US", { weekday: "long" })}
                        </td>

                        <td>{d.toLocaleDateString()}</td>

                        <td>
                          {b.startTime} - {b.endTime}
                        </td>

                        <td>{b.reason || "-"}</td>

                        <td>
                          <div className="d-flex gap-2">
                            <button
                              className="btn btn-sm btn-warning"
                              onClick={() => handleEdit(b)}
                              title="Edit"
                            >
                              <i className="bi bi-pencil-square"></i>
                            </button>

                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => handleDelete(b._id)}
                              title="Delete"
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* //=================Avalvility date====================// */}
            <div className="mt-4">
              <div className="d-flex justify-content-between align-items-center mt-4 mb-2">
                {/* LEFT */}
                <h5 style={{ marginBottom: 0 }}>Weekly Availability</h5>

                {/* RIGHT */}
                <div className="d-flex align-items-center gap-3">
                  {/* Toggle */}
                  <div className="d-flex align-items-center gap-2">
                    <span
                      style={{
                        color: availability?.isOnlineAvailable
                          ? "green"
                          : "red",
                        fontWeight: "500",
                      }}
                    >
                      {availability?.isOnlineAvailable ? "Online" : "Offline"}
                    </span>

                    <button
                      onClick={handleToggleStatus}
                      style={{
                        width: "45px",
                        height: "22px",
                        background: availability?.isOnlineAvailable
                          ? "#28a745"
                          : "#ccc",
                        borderRadius: "20px",
                        border: "none",
                        position: "relative",
                        cursor: "pointer",
                      }}
                    >
                      <span
                        style={{
                          width: "20px",
                          height: "20px",
                          background: "#fff",
                          position: "absolute",
                          top: "1px",
                          left: availability?.isOnlineAvailable
                            ? "23px"
                            : "1px",
                          borderRadius: "50%",
                          transition: "0.3s",
                        }}
                      ></span>
                    </button>
                  </div>

                  {/* Edit Button */}
                  <button
                    onClick={handleOpenUpdateModal}
                    style={{
                      padding: "4px 10px",
                      fontSize: "13px",
                      borderRadius: "6px",
                      border: "1px solid #0d6efd",
                      backgroundColor: "#0d6efd",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      cursor: "pointer",
                    }}
                  >
                    <i className="bi bi-pencil-square"></i>
                    Edit Full Week
                  </button>
                </div>
              </div>
              <table className="table table-bordered mt-2">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Day</th>
                    <th>Status</th>
                    <th>Start</th>
                    <th>End</th>
                    {/* <th>Action</th> */}
                  </tr>
                </thead>

                <tbody>
                  {availability?.weeklySchedule?.map((day, i) => (
                    <tr key={day._id}>
                      <td>{i + 1}</td>

                      <td>{day.day}</td>

                      <td>
                        <span
                          className={
                            day.enabled ? "text-success" : "text-danger"
                          }
                        >
                          {day.enabled ? "Available" : "Off"}
                        </span>
                      </td>

                      <td>{day.start}</td>
                      <td>{day.end}</td>

                      {/* <td>
                        <div className="d-flex align-items-center gap-2">
                          <label
                            style={{
                              position: "relative",
                              display: "inline-block",
                              width: "34px",
                              height: "18px",
                              marginBottom: 0,
                              cursor: "pointer",
                            }}
                          >
                            <input
                              type="checkbox"
                              checked={day.status === "On"}
                              onChange={() => handleToggle(day)}
                              style={{ opacity: 0, width: 0, height: 0 }}
                            />

                            <span
                              style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                backgroundColor:
                                  day.status === "On" ? "#0d6efd" : "#ccc",
                                borderRadius: "34px",
                                transition: "0.3s",
                              }}
                            ></span>

                            <span
                              style={{
                                position: "absolute",
                                height: "14px",
                                width: "14px",
                                left: day.status === "On" ? "18px" : "2px",
                                bottom: "2px",
                                backgroundColor: "white",
                                borderRadius: "50%",
                                transition: "0.3s",
                              }}
                            ></span>
                          </label>
                        </div>
                      </td> */}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
