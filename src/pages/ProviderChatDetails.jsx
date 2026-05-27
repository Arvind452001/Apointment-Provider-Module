import { useEffect, useRef, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";
import { deleteMessageApi, getMessages } from "../api/chatApi";
import { socket } from "../socket/socket";

export default function ProviderChatDetails() {
  const { id } = useParams(); // recipientId
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("authToken");

  const currentUserId = user?.user?._id;

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [openMenuId, setOpenMenuId] = useState(null);

  const toggleMenu = (id) => {
    setOpenMenuId(prev => (prev === id ? null : id));
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this message?")) return;

    try {
      await deleteMessageApi(id);
      setMessages(prev => prev.filter(msg => msg._id !== id));
      setOpenMenuId(null);
    } catch (err) {
      console.log(err);
    }
  };

  const typingTimeout = useRef(null);
  const chatBoxRef = useRef();
  const bottomRef = useRef();

  const userName = location.state?.name || "User";

  const handleTyping = (e) => {
    setText(e.target.value);
    socket.emit("typing", { recipientId: id });
    clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => {
      socket.emit("stop-typing");
    }, 1000);
  };

  useEffect(() => {
    socket.on("user-typing", () => {
      setIsTyping(true);
    });

    socket.on("user-stop-typing", () => {
      setIsTyping(false);
    });

    return () => {
      socket.off("user-typing");
      socket.off("user-stop-typing");
    };
  }, []);

  useEffect(() => {
    socket.auth = { token };
    socket.connect();

    socket.on("connect", () => {
      console.log("✅ Connected:", socket.id);
    });

    socket.on("connect_error", (err) => {
      console.log("❌ Socket Error:", err.message);
    });

    return () => {
      socket.disconnect();
    };
  }, [token]);

  useEffect(() => {
    if (!id) return;
    socket.emit("join-chat", { recipientId: id });
  }, [id]);

  useEffect(() => {
    const chatRoomId = [currentUserId, id].sort().join("_");
    const fetchMessages = async () => {
      try {
        const res = await getMessages(chatRoomId);
        const msgs = Array.isArray(res) ? res : res.data || [];
        setMessages(msgs);
      } catch (err) {
        console.log(err);
      }
    };
    if (currentUserId && id) fetchMessages();
  }, [currentUserId, id]);

  useEffect(() => {
    socket.on("receive-message", (msg) => {
      setMessages((prev) => [...prev, msg]);
      socket.emit("mark-read", { messageId: msg._id });
    });
    return () => socket.off("receive-message");
  }, []);

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTo({
        top: chatBoxRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  const handleSend = () => {
    if (!text.trim()) return;
    socket.emit("send-message", { recipientId: id, message: text });
    setText("");
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return "";
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      <Header />

      <div className="user-dashboard pt-100 pb-60">
        <div className="container">
          <div className="row gx-xl-5">
            <div className="col-lg-3">
              <Sidebar />
            </div>

            <div className="col-lg-9">
              <div className="user-profile-details mb-30">
                <div className="account-info radius-md">
                  <div className="title">
                    <h5 className="fw-bold mb-3">Chat with {userName}</h5>
                  </div>

                  <div className="chat-container">
                    <div ref={chatBoxRef} className="chat-messages">
                      {messages.map((msg) => {
                        const isMe = msg.senderId === currentUserId;
                        return (
                          <div
                            key={msg._id}
                            className={`message-row ${isMe ? "own" : "other"}`}
                          >
                            <div className="message-wrapper">
                              <div className="message-bubble">
                                <div className="message-text">{msg.message}</div>
                                <div className="message-footer">
                                  <span className="message-time">{formatTime(msg.createdAt)}</span>
                                  {isMe && (
                                    <span className="message-status">
                                      {msg.status === "read" ? "✓✓" : "✓"}
                                    </span>
                                  )}
                                </div>
                              </div>
                              {isMe && (
                                <div className="message-actions">
                                  <button
                                    className="menu-btn"
                                    onClick={() => toggleMenu(msg._id)}
                                  >
                                    ⋮
                                  </button>
                                  {openMenuId === msg._id && (
                                    <div className="delete-menu">
                                      <button onClick={() => handleDelete(msg._id)}>Delete</button>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                      <div ref={bottomRef} />
                    </div>

                    {isTyping && (
                      <div className="typing-indicator">
                        <span>{userName} is typing</span>
                        <span className="dots">...</span>
                      </div>
                    )}

                    <div className="chat-input-area">
                      <input
                        className="chat-input"
                        value={text}
                        onChange={handleTyping}
                        placeholder="Type a message..."
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                      />
                      <button onClick={handleSend} className="send-btn">
                        Send
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          /* New modern theme - distinct from previous version */
          .chat-container {
            background: linear-gradient(145deg, #e9eff7 0%, #dfe6f0 100%);
            border-radius: 24px;
            overflow: hidden;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
          }

          .chat-messages {
            height: calc(100vh - 280px);
            overflow-y: auto;
            padding: 24px 20px;
            display: flex;
            flex-direction: column;
            gap: 16px;
            scroll-behavior: smooth;
          }

          /* Scrollbar */
          .chat-messages::-webkit-scrollbar {
            width: 6px;
          }
          .chat-messages::-webkit-scrollbar-track {
            background: #cdd9ed;
            border-radius: 10px;
          }
          .chat-messages::-webkit-scrollbar-thumb {
            background: #8ba0bc;
            border-radius: 10px;
          }

          /* Message row alignment */
          .message-row {
            display: flex;
            width: 100%;
          }
          .message-row.own {
            justify-content: flex-end;
          }
          .message-row.other {
            justify-content: flex-start;
          }

          /* Wrapper for bubble + actions */
          .message-wrapper {
            display: flex;
            align-items: flex-end;
            gap: 8px;
            max-width: 75%;
            position: relative;
          }
          .own .message-wrapper {
            flex-direction: row-reverse;
          }

          /* Bubble styling - distinct gradient for own messages */
          .message-bubble {
            background: #ffffff;
            padding: 12px 16px;
            border-radius: 20px;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
            transition: all 0.2s ease;
            word-break: break-word;
          }
          .own .message-bubble {
            background: linear-gradient(135deg, #0b2b40 0%, #1a4a5f 100%);
            color: #f0f9ff;
            border-bottom-right-radius: 6px;
          }
          .other .message-bubble {
            background: white;
            color: #1e2a3a;
            border-bottom-left-radius: 6px;
            border: 1px solid rgba(0, 0, 0, 0.05);
          }

          /* Message text */
          .message-text {
            font-size: 14px;
            line-height: 1.45;
            margin-bottom: 6px;
          }

          /* Footer (time + status) */
          .message-footer {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 8px;
            font-size: 10px;
            opacity: 0.75;
          }
          .own .message-footer {
            color: #cbdbe0;
          }
          .other .message-footer {
            color: #7f8c9a;
          }
          .message-status {
            font-size: 11px;
            letter-spacing: -0.5px;
          }

          /* Three-dot menu */
          .message-actions {
            position: relative;
            display: flex;
            align-items: center;
          }
          .menu-btn {
            background: rgba(0, 0, 0, 0.05);
            border: none;
            width: 28px;
            height: 28px;
            border-radius: 50%;
            font-size: 18px;
            cursor: pointer;
            color: #4a627a;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.2s;
          }
          .menu-btn:hover {
            background: rgba(0, 0, 0, 0.12);
          }
          .delete-menu {
            position: absolute;
            bottom: 100%;
            right: 0;
            margin-bottom: 8px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
            overflow: hidden;
            z-index: 20;
          }
          .delete-menu button {
            padding: 8px 16px;
            border: none;
            background: white;
            color: #dc2626;
            font-size: 13px;
            cursor: pointer;
            width: 100%;
            text-align: left;
            transition: background 0.2s;
          }
          .delete-menu button:hover {
            background: #fff0f0;
          }

          /* Typing indicator */
          .typing-indicator {
            padding: 8px 20px;
            font-size: 12px;
            color: #4b6b8f;
            background: #eef3fc;
            border-top: 1px solid #d0dfef;
            display: flex;
            align-items: center;
            gap: 4px;
          }
          .dots {
            animation: blink 1.4s infinite;
            font-weight: bold;
          }
          @keyframes blink {
            0%, 100% { opacity: 0.2; }
            50% { opacity: 1; }
          }

          /* Input area - redesigned with rounded corners and subtle shadow */
          .chat-input-area {
            display: flex;
            gap: 12px;
            padding: 16px 20px;
            background: white;
            border-top: 1px solid #e2edf7;
          }
          .chat-input {
            flex: 1;
            border: 1px solid #cbdde9;
            border-radius: 30px;
            padding: 12px 20px;
            font-size: 14px;
            outline: none;
            background: #fefefe;
            transition: all 0.2s;
          }
          .chat-input:focus {
            border-color: #1a5d7a;
            box-shadow: 0 0 0 3px rgba(26, 93, 122, 0.15);
          }
          .send-btn {
            background: #1a5d7a;
            color: white;
            border: none;
            border-radius: 30px;
            padding: 0 24px;
            font-weight: 600;
            font-size: 14px;
            cursor: pointer;
            transition: background 0.2s, transform 0.1s;
          }
          .send-btn:hover {
            background: #0f445b;
          }
          .send-btn:active {
            transform: scale(0.97);
          }

          /* Responsive */
          @media (max-width: 768px) {
            .chat-messages {
              height: calc(100vh - 230px);
              padding: 16px 12px;
            }
            .message-wrapper {
              max-width: 85%;
            }
            .chat-input {
              padding: 10px 16px;
              font-size: 13px;
            }
            .send-btn {
              padding: 0 18px;
            }
          }
        `}</style>
      </div>

      <Footer />
    </>
  );
}