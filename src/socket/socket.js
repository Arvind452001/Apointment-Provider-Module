import { io } from "socket.io-client";

export const socket = io("https://appointment.aitechnotech.in", {
  auth: {
    token: localStorage.getItem("authToken"), // 🔥 MUST
  },
  withCredentials: true,
  transports: ["websocket"],
  autoConnect: false,
});