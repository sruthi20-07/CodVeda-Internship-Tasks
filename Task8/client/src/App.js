import { useEffect, useRef, useState } from "react";
import socket from "./socket";

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // ✅ useRef for socket id (important)
  const mySocketId = useRef(null);

  useEffect(() => {
    // Get socket id once connected
    socket.on("connect", () => {
      mySocketId.current = socket.id;
      console.log("My socket id:", socket.id);
    });

    socket.on("receiveMessage", (data) => {
      // Always show the message
      setMessages((prev) => [...prev, data.text]);

      // Show notification ONLY if message is from another tab
      if (data.senderId !== mySocketId.current) {
        setNotifications((prev) => [
          ...prev,
          "🔔 New message received"
        ]);
      }
    });

    return () => {
      socket.off("connect");
      socket.off("receiveMessage");
    };
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;
    socket.emit("sendMessage", input);
    setInput("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Real Time Chat</h2>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={sendMessage}>Send</button>

      <ul>
        {messages.map((msg, index) => (
          <li key={index}>
            <strong>User:</strong> {msg}
          </li>
        ))}
      </ul>

      <h2>Notifications</h2>

      <ul>
        {notifications.map((note, index) => (
          <li key={index}>{note}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
