import { apiClient } from "./apiClient";


// 🔥 Block Time API
export const blockTimeApi = async (providerId, data) => {
    console.log(providerId)
  const res = await apiClient.post(
    `/availability/${providerId}/block-time`,
    data
  );
  return res.data;
};


// 🔥 2. GET ALL BLOCK TIMES
export const getAllBlockTimes = async (providerId) => {
  const res = await apiClient.get(
    `/availability/${providerId}/block-times`
  );

  return res.data;
};


// 🔥 3. GET BLOCK TIMES BY DATE
export const getBlockTimesByDate = async (providerId, date) => {
  const res = await apiClient.get(
    `/availability/${providerId}/block-time/date/${date}`
  );
  return res.data;
};


// 🔥 4. UPDATE BLOCK TIME
export const updateBlockTime = async (providerId, blockId, data) => {
  const res = await apiClient.put(
    `/availability/${providerId}/block-time/${blockId}`,
    data
  );
  return res.data;
};


// 🔥 5. DELETE BLOCK TIME
export const deleteBlockTime = async (blockId) => {
  const res = await apiClient.delete(
    `/availability/block-time/${blockId}`
  );
  return res.data;
};

//=========================Availability API========================//
// Create Availability
export const createAvailabilityApi = async (providerId, data) => {
  const res = await apiClient.post(
    `/providers/availability/${providerId}`,
    data
  );
  return res.data;
};
// GET Availability
export const getProviderAvailability = async (providerId) => {
  const res = await apiClient.get(`/availability/${providerId}`);
  return res.data;
};

// UPDATE full weekly
export const updateAvailabilityApi = async (providerId, data) => {
  const res = await apiClient.put(`/availability/${providerId}`, data);
  return res.data;
};

// TOGGLE online
export const toggleOnlineStatusApi = async (providerId) => {
  const res = await apiClient.patch(`/availability/${providerId}/toggle-online`);
  return res.data;
};

// UPDATE single day
export const updateDayScheduleApi = async (providerId, day, data) => {
  const res = await apiClient.patch(
    `/availability/${providerId}/day/${day}`,
    data
  );
  return res.data;
};