import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { io } from "socket.io-client";
import API from "../api/axios";

const Chat = () => {
  const { rideId } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [socket, setSocket] = useState(null);
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!user || !token) {
      navigate("/login");
      return;
    }

    // Fetch initial messages
    const fetchMessages = async () => {
      try {
        const res = await API.get(`/api/chat/${rideId}`);
        setMessages(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch messages:", err);
        setLoading(false);
      }
    };

    fetchMessages();

    // Connect to socket
    const socketInstance = io("http://localhost:5000", {
      auth: { token }
    });

    socketInstance.on("connect", () => {
      console.log("Connected to chat");
      socketInstance.emit("joinRide", rideId);
    });

    socketInstance.on("newMessage", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    socketInstance.on("connect_error", (err) => {
      console.error("Socket connection error:", err);
    });

    socketRef.current = socketInstance;
    setSocket(socketInstance);

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [rideId, user, token, navigate]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !socket) return;

    socket.emit("sendMessage", {
      rideId,
      text: newMessage.trim()
    });

    setNewMessage("");
  };

  if (loading) {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        <p>Loading chat...</p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <div
        style={{
          padding: "15px 20px",
          backgroundColor: "#2196F3",
          color: "white",
          display: "flex",
          alignItems: "center",
          gap: "15px"
        }}
      >
        <button
          onClick={() => navigate(-1)}
          style={{
            backgroundColor: "transparent",
            border: "none",
            color: "white",
            fontSize: "20px",
            cursor: "pointer"
          }}
        >
          ←
        </button>
        <h2 style={{ margin: 0 }}>Chat</h2>
      </div>

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px",
          backgroundColor: "#f5f5f5"
        }}
      >
        {messages.length === 0 ? (
          <div style={{ textAlign: "center", padding: "50px", color: "#999" }}>
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((msg) => {
            const senderId = typeof msg.senderId === "object" ? msg.senderId._id : msg.senderId;
            const isOwnMessage = senderId === user?.id;
            return (
              <div
                key={msg._id}
                style={{
                  display: "flex",
                  justifyContent: isOwnMessage ? "flex-end" : "flex-start",
                  marginBottom: "15px"
                }}
              >
                <div
                  style={{
                    maxWidth: "70%",
                    padding: "12px 16px",
                    borderRadius: "18px",
                    backgroundColor: isOwnMessage ? "#2196F3" : "white",
                    color: isOwnMessage ? "white" : "black",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.1)"
                  }}
                >
                  {!isOwnMessage && (
                    <div style={{ fontSize: "12px", marginBottom: "5px", opacity: 0.8 }}>
                      {typeof msg.senderId === "object" ? msg.senderId.name : "User"}
                    </div>
                  )}
                  <div>{msg.text}</div>
                  <div
                    style={{
                      fontSize: "10px",
                      marginTop: "5px",
                      opacity: 0.7,
                      textAlign: "right"
                    }}
                  >
                    {new Date(msg.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <form
        onSubmit={handleSendMessage}
        style={{
          padding: "15px",
          backgroundColor: "white",
          borderTop: "1px solid #ddd",
          display: "flex",
          gap: "10px"
        }}
      >
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
          style={{
            flex: 1,
            padding: "12px",
            border: "1px solid #ddd",
            borderRadius: "25px",
            fontSize: "16px",
            outline: "none"
          }}
        />
        <button
          type="submit"
          disabled={!newMessage.trim()}
          style={{
            padding: "12px 24px",
            backgroundColor: newMessage.trim() ? "#2196F3" : "#ccc",
            color: "white",
            border: "none",
            borderRadius: "25px",
            cursor: newMessage.trim() ? "pointer" : "not-allowed",
            fontSize: "16px"
          }}
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default Chat;

