import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";
import PageTitle from "../components/PageTitle";
import { useEffect, useState, useMemo } from "react";
import { getConversations } from "../api/chatApi";
import { socketService } from "../socket/socketService";
import { socket } from "../socket/socket";

export default function ProviderChat() {
  const [chats, setChats] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [unread, setUnread] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const currentUserId = user?.user?._id;

  // Load conversations with unread counts
  const loadChats = async () => {
    try {
      setLoading(true);
      const res = await getConversations();
      const data = Array.isArray(res) ? res : res.data || [];
      setChats(data);

      // Initialize unread counts from API
      const unreadMap = {};
      data.forEach((conv) => {
        if (conv.unreadCount > 0) {
          unreadMap[conv._id] = conv.unreadCount;
        }
      });
      setUnread(unreadMap);
    } catch (err) {
      console.error("Chat load error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    loadChats();
  }, []);

  // Join sidebar room (for notifications)
  useEffect(() => {
    if (currentUserId) {
      socket.emit("join-chat", { recipientId: currentUserId });
      console.log("✅ Joined sidebar room:", currentUserId);
    }
  }, [currentUserId]);

  // Socket connection and real-time updates
  useEffect(() => {
    socketService.connect();

    socketService.onConnect(() => setIsConnected(true));
    socketService.onDisconnect(() => setIsConnected(false));

    const handleReceiveMessage = (msg) => {
      console.log("📩 New message:", msg);
      // Refresh conversation list (update last message)
      loadChats();

      const otherUserId =
        String(msg.senderId) === String(currentUserId)
          ? msg.receiverId
          : msg.senderId;

      if (String(otherUserId) !== String(currentUserId)) {
        setUnread((prev) => ({
          ...prev,
          [otherUserId]: (prev[otherUserId] || 0) + 1,
        }));
      }
    };

    socket.on("receive-message", handleReceiveMessage);

    return () => {
      socketService.removeListener("connect");
      socketService.removeListener("disconnect");
      socket.off("receive-message", handleReceiveMessage);
    };
  }, [currentUserId]);

  // Online users tracking
  useEffect(() => {
    const handleUserOnline = (data) => {
      setOnlineUsers(data.activeUsers || []);
    };
    const handleUserOffline = (data) => {
      setOnlineUsers((prev) => prev.filter((u) => u.userId !== data.userId));
    };

    socket.on("user-online", handleUserOnline);
    socket.on("user-offline", handleUserOffline);

    return () => {
      socket.off("user-online", handleUserOnline);
      socket.off("user-offline", handleUserOffline);
    };
  }, []);

  // Reset unread count when clicking a chat
  const handleChatClick = (chatId) => {
    setUnread((prev) => ({ ...prev, [chatId]: 0 }));
  };

  // Filter chats by search
  const filteredChats = useMemo(() => {
    if (!searchTerm.trim()) return chats;
    return chats.filter((chat) =>
      (chat.name || chat.senderName || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  }, [chats, searchTerm]);

  // Format message time
  const formatTime = (timestamp) => {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m`;
    if (diffHours < 24) return `${diffHours}h`;
    if (diffDays === 1) return "Yesterday";
    return date.toLocaleDateString();
  };

  return (
    <>
      <Header />

      <PageTitle
        title="Provider Chat"
        breadcrumbs={[
          { label: "Home", link: "/" },
          { label: "My Chats", active: true },
        ]}
      />

      <div className="user-dashboard pt-100 pb-60">
        <div className="container">
          <div className="row gx-xl-5">
            <div className="col-lg-3">
              <Sidebar />
            </div>

            <div className="col-lg-9">
              <div className="user-profile-details mb-30">
                <div className="account-info radius-md">
                  <div className="title d-flex justify-content-between align-items-center">
                    <h4>Conversations</h4>
                    <span
                      style={{
                        fontSize: "12px",
                        color: isConnected ? "#10b981" : "#ef4444",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-block",
                          width: "8px",
                          height: "8px",
                          borderRadius: "50%",
                          backgroundColor: isConnected ? "#10b981" : "#ef4444",
                        }}
                      />
                      {isConnected ? "Connected" : "Offline"}
                    </span>
                  </div>

                  <div className="main-info">
                    <style>{`
                      /* Provider theme - distinct from user side */
                      .messages-left-provider {
                        width: 100%;
                        background: #ffffff;
                        overflow-y: auto;
                        padding: 16px;
                        height: calc(100vh - 240px);
                        border-radius: 16px;
                        box-shadow: 0 1px 3px rgba(0,0,0,0.05);
                      }

                      /* Custom scrollbar */
                      .messages-left-provider::-webkit-scrollbar {
                        width: 4px;
                      }
                      .messages-left-provider::-webkit-scrollbar-track {
                        background: #f1f1f1;
                        border-radius: 10px;
                      }
                      .messages-left-provider::-webkit-scrollbar-thumb {
                        background: #cbd5e1;
                        border-radius: 10px;
                      }

                      /* Chat item - provider style (green accents) */
                      .msg-user-provider {
                        display: flex;
                        align-items: center;
                        gap: 14px;
                        padding: 14px;
                        border-radius: 20px;
                        transition: all 0.2s ease;
                        cursor: pointer;
                        margin-bottom: 8px;
                        background: #ffffff;
                        border: 1px solid #eef2e6;
                        text-decoration: none;
                        color: #1e293b;
                        position: relative;
                      }

                      .msg-user-provider:hover {
                        background: #f7faf4;
                        border-color: #cce3b0;
                        transform: translateX(2px);
                      }

                      /* Avatar */
                      .msg-user-provider img {
                        object-fit: cover;
                        border-radius: 50%;
                        width: 52px;
                        height: 52px;
                        border: 2px solid #fff;
                        box-shadow: 0 2px 6px rgba(0,0,0,0.05);
                      }

                      /* Content */
                      .chat-content-provider {
                        flex: 1;
                        min-width: 0;
                      }

                      .chat-name-provider {
                        font-weight: 600;
                        font-size: 15px;
                        margin-bottom: 4px;
                        display: flex;
                        align-items: center;
                        gap: 8px;
                        color: #2d3e2b;
                      }

                      .last-message-provider {
                        font-size: 13px;
                        color: #5b6e53;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        max-width: 200px;
                      }

                      /* Meta */
                      .chat-meta-provider {
                        display: flex;
                        flex-direction: column;
                        align-items: flex-end;
                        gap: 6px;
                      }

                      .message-time-provider {
                        font-size: 11px;
                        color: #9ca88f;
                      }

                      .unread-badge-provider {
                        background: #2c7a2f;
                        color: white;
                        border-radius: 30px;
                        padding: 2px 8px;
                        font-size: 11px;
                        font-weight: 600;
                        min-width: 20px;
                        text-align: center;
                      }

                      /* Online status dot */
                      .online-dot-provider {
                        display: inline-block;
                        width: 10px;
                        height: 10px;
                        border-radius: 50%;
                        background-color: #22c55e;
                        box-shadow: 0 0 0 2px white;
                      }

                      .offline-dot-provider {
                        background-color: #cbd5e1;
                      }

                      /* Search input - provider style */
                      .search-input-provider {
                        width: 100%;
                        padding: 12px 16px;
                        border: 1px solid #e2e8c3;
                        border-radius: 40px;
                        font-size: 14px;
                        outline: none;
                        transition: all 0.2s;
                        background: #fefcf5;
                        margin-bottom: 16px;
                      }
                      .search-input-provider:focus {
                        border-color: #2c7a2f;
                        background: white;
                        box-shadow: 0 0 0 3px rgba(44,122,47,0.1);
                      }

                      /* Empty state */
                      .empty-state-provider {
                        text-align: center;
                        padding: 48px 20px;
                        color: #9ca88f;
                      }

                      /* Loading skeleton */
                      .skeleton-item-provider {
                        display: flex;
                        gap: 14px;
                        padding: 14px;
                        margin-bottom: 8px;
                        background: #fafcf7;
                        border-radius: 20px;
                        animation: pulse-provider 1.5s infinite;
                      }
                      @keyframes pulse-provider {
                        0% { opacity: 0.6; }
                        50% { opacity: 1; }
                        100% { opacity: 0.6; }
                      }
                      .skeleton-avatar-provider {
                        width: 52px;
                        height: 52px;
                        background: #e2e8c3;
                        border-radius: 50%;
                      }
                      .skeleton-text-provider {
                        flex: 1;
                        height: 48px;
                        background: #e2e8c3;
                        border-radius: 12px;
                      }
                    `}</style>

                    <div className="content-area">
                      <div className="messages-left-provider">
                        <input
                          type="text"
                          className="search-input-provider"
                          placeholder="Search conversations..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                        />

                        {loading ? (
                          Array.from({ length: 4 }).map((_, idx) => (
                            <div key={idx} className="skeleton-item-provider">
                              <div className="skeleton-avatar-provider" />
                              <div className="skeleton-text-provider" />
                            </div>
                          ))
                        ) : filteredChats.length === 0 ? (
                          <div className="empty-state-provider">
                            <p>No conversations yet</p>
                          </div>
                        ) : (
                          filteredChats.map((chat) => {
                            const isOnline = onlineUsers.some(
                              (u) => u.userId === chat._id
                            );
                            const unreadCount = unread[chat._id] || 0;
                            const displayName = chat.name || chat.senderName || "Customer";
                            const lastMessage = chat.lastMessage || "No messages yet";
                            const timestamp = chat.timestamp || chat.updatedAt;

                            return (
                              <Link
                                key={chat._id}
                                to={`/provider/chat-details/${chat._id}`}
                                state={{ name: displayName }}
                                className="msg-user-provider"
                                onClick={() => handleChatClick(chat._id)}
                              >
                                <img
                                  src={
                                    chat.avatar ||
                                    `https://ui-avatars.com/api/?background=1a5d7a&color=fff&name=${encodeURIComponent(
                                      displayName
                                    )}`
                                  }
                                  alt={displayName}
                                />
                                <div className="chat-content-provider">
                                  <div className="chat-name-provider">
                                    {displayName}
                                    <span
                                      className={`online-dot-provider ${
                                        !isOnline ? "offline-dot-provider" : ""
                                      }`}
                                      title={isOnline ? "Online" : "Offline"}
                                    />
                                  </div>
                                  <div className="last-message-provider">{lastMessage}</div>
                                </div>
                                <div className="chat-meta-provider">
                                  <span className="message-time-provider">
                                    {formatTime(timestamp)}
                                  </span>
                                  {unreadCount > 0 && (
                                    <span className="unread-badge-provider">
                                      {unreadCount > 9 ? "9+" : unreadCount}
                                    </span>
                                  )}
                                </div>
                              </Link>
                            );
                          })
                        )}
                      </div>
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