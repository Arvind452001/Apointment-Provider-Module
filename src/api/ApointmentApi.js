import { apiClient } from "./apiClient";

// get all booking
export const getAllBooking = async () => {
  const res = await apiClient.get("/providers/getAllBookings");
  return res.data;
};


// get todays  booking
export const getTodaysBooking = async () => {
  const res = await apiClient.get("/providers/getTodayBookings");
  return res.data;
};


// ✅ Get booking by ID
export const getBookingById = async (id) => {
    console.log("id",id)
  try {
    const res = await apiClient.get(`/providers/bookingById/${id}`);
      console.log("res",res)
    return res.data;
  } catch (error) {
    console.error("Get booking by id error:", error);
    throw error;
  }
};

// ✅ Change Booking status
export const updateBookingStatus = async (id, status) => {
  try {
    const res = await apiClient.patch(
      `/providers/bookingById/${id}/status`, {status}
    );
    return res.data;
  } catch (error) {
    console.error("Update status error:", error);
    throw error;
  }
};


