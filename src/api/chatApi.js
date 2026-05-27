import { apiClient } from "./apiClient";

// 🔹 Get all conversations (sidebar)
export const getConversations = async () => {
  const res = await apiClient.get("/chat/conversations");
  return res.data;
};

// 🔹 Get messages of a chat room
export const getMessages = async (chatRoomId) => {
  const res = await apiClient.get(`/chat/messages/${chatRoomId}`);
  return res.data;
};

// 🔹 Send message
export const sendMessage = async (data) => {
  const res = await apiClient.post("/chat/send", data);
  return res.data;
};

// 🔹 Mark message as read
export const markAsRead = async (messageId) => {
  const res = await apiClient.patch(`/chat/read/${messageId}`);
  return res.data;
};

// 🔹 Get unread count
export const getUnreadCount = async () => {
  const res = await apiClient.get("/chat/unread-count");
  return res.data;
};

// 🔹 create chat
export const createOrGetChat  = async (data) => {
  const res = await apiClient.post("/chat/create-or-get", data);
  return res.data;
};

// 🔹 delete chat
export const deleteMessageApi  = async (id) => {
  const res = await apiClient.delete(`/chat/messages/${id}`);
  return res.data;
};