
import React, { Suspense, useState } from "react";
import "./design-system/Button.css";
import "./styles.css"; 

const ChatApp = React.lazy(() => import("chatApp/ChatApp"));
const EmailApp = React.lazy(() => import("emailApp/EmailApp"));

export default function App() {
  const [activeTab, setActiveTab] = useState("chat");

  return (
    <div className="host-container">
      <header className="host-header">
        <h1>Main Host Application</h1>
        <p>Micro-Frontend Architecture with Shared Design System</p>
      </header>

      <section className="design-system">
        <h2>Shared Design System</h2>
        <button className="custom-button">Host Button</button>
      </section>

      <section className="tabs-section">
        <div className="tabs">
          <button
            className={`tab ${activeTab === "chat" ? "active" : ""}`}
            onClick={() => setActiveTab("chat")}
          >
            Chat App
          </button>
          <button
            className={`tab ${activeTab === "email" ? "active" : ""}`}
            onClick={() => setActiveTab("email")}
          >
            Email App
          </button>
        </div>

        <div className="tab-content">
          <Suspense fallback={<div className="loading">Loading Chat App...</div>}>
            {activeTab === "chat" && <ChatApp />}
          </Suspense>

          <Suspense fallback={<div className="loading">Loading Email App...</div>}>
            {activeTab === "email" && <EmailApp />}
          </Suspense>
        </div>
      </section>
    </div>
  );
}
