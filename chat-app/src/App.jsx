import React, { useState, useEffect, useRef } from "react";
import "./styles.css";

export default function ChatApp() {
  const [messages, setMessages] = useState([
    { user: "System", text: "Hello from Chat App", time: new Date().toLocaleTimeString() },
  ]);
  const [username, setUsername] = useState("User1");
  const [input, setInput] = useState("");
  const [Button, setButton] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    import("host/Button")
      .then((mod) => setButton(() => mod.default))
      .catch((err) => console.error("Failed to load host Button:", err));
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((msgs) => [
      ...msgs,
      { user: username, text: input, time: new Date().toLocaleTimeString() },
    ]);
    setInput("");
  };

  if (!Button) return <div>Loading Button...</div>;

  return (
    <div className="chat-container">
      <h2>Chat Micro-Frontend</h2>


      <div className="username-section">
        <label htmlFor="username">Username:</label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="username-input"
        />
      </div>

      <div className="messages-section">
        {messages.map((msg, i) => (
          <div key={i} className="message-item">
            <span className="message-user">{msg.user}</span>
            <span className="message-time">{msg.time}</span>
            <div className="message-text">{msg.text}</div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="input-section">
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          className="message-input"
        />
        <Button onClick={sendMessage}>Send</Button>
      </div>
    </div>
  );
}
