import React, { useState, useEffect, useRef } from "react";
import "./styles.css";

export default function EmailApp() {
  const [emails, setEmails] = useState([
    {
      from: "system@example.com",
      subject: "Welcome!",
      message: "This is your first email.",
      time: new Date().toLocaleTimeString(),
    },
  ]);

  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [Button, setButton] = useState(null);
  const emailsEndRef = useRef(null);

  useEffect(() => {
    import("host/Button")
      .then((mod) => setButton(() => mod.default))
      .catch((err) => console.error("Failed to load host Button:", err));
  }, []);

  useEffect(() => {
    emailsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [emails]);

  const sendEmail = () => {
    if (!to.trim() || !subject.trim() || !message.trim()) return;

    setEmails((prev) => [
      ...prev,
      { from: to, subject, message, time: new Date().toLocaleTimeString() },
    ]);

    setTo("");
    setSubject("");
    setMessage("");
  };

  if (!Button) return <div>Loading Button...</div>;

  return (
    <div className="email-container">
      <h2>Email Micro-Frontend</h2>

      <div className="compose-section">
        <input
          type="text"
          placeholder="To"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="input-field small"
        />

        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="input-field large"
        />

        <textarea
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="message-box"
        />

        <div className="send-button">
          <Button onClick={sendEmail}>Send Email</Button>
        </div>
      </div>

      <div className="emails-list">
        {emails.map((email, i) => (
          <div key={i} className="email-item">
            <div className="email-header">
              <span className="email-from">From: {email.from}</span>
              <span className="email-time">{email.time}</span>
            </div>
            <div className="email-subject">{email.subject}</div>
            <div className="email-message">{email.message}</div>
          </div>
        ))}
        <div ref={emailsEndRef} />
      </div>
    </div>
  );
}
