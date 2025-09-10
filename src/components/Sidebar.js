// src/components/Sidebar.js
import React from "react";

export default function Sidebar() {
  return (
    <div className="card sidebar">
      <div className="title">Menu</div>
      <div className="menu-item">🏠 Home</div>
      <div className="menu-item">👤 Profile</div>
      <div className="menu-item">💬 Messages</div>
      <div className="menu-item">⚙️ Settings</div>
    </div>
  );
}
