import React, { useState, useEffect } from "react";
import { db } from "../../firebaseConfig";
import { ref, onValue, set, remove, update } from "firebase/database";
import { v4 as uuidv4 } from "uuid";
import "../style/AdminDashboard.css";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ fullName: "", email: "" });
  const [editId, setEditId] = useState(null);
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);

  // Popup states
  const [showPopup, setShowPopup] = useState(false);
  const [popupType, setPopupType] = useState(""); // "addUser", "editUser", "card"

  // Fetch users
  useEffect(() => {
    const usersRef = ref(db, "users");
    onValue(usersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setUsers(Object.entries(data));
      } else {
        setUsers([]);
      }
    });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      update(ref(db, "users/" + editId), formData);
      setEditId(null);
    } else {
      const id = uuidv4();
      set(ref(db, "users/" + id), formData);
    }
    setFormData({ fullName: "", email: "" });
    setShowPopup(false);
  };

  const handleEdit = (id, user) => {
    setEditId(id);
    setFormData(user);
    setPopupType("editUser");
    setShowPopup(true);
  };

  const handleAddUser = () => {
    setEditId(null);
    setFormData({ fullName: "", email: "" });
    setPopupType("addUser");
    setShowPopup(true);
  };

  const handleDelete = (id) => {
    remove(ref(db, "users/" + id));
  };

  // Card popup handler
  const openCardPopup = (type) => {
    setPopupType(type);
    setShowPopup(true);
  };

  return (
    <div className={darkMode ? "dark-theme" : ""} style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
        <button className="sidebar-toggle" onClick={() => setCollapsed(!collapsed)}>
          ☰
        </button>
        {!collapsed && <h2>Admin Panel</h2>}

        <a href="#" onClick={() => setActiveTab("dashboard")}>🏠 {collapsed ? "" : "Dashboard"}</a>
        <a href="#" onClick={() => setActiveTab("users")}>👥 {collapsed ? "" : "Users"}</a>
        <a href="#" onClick={() => setActiveTab("settings")}>⚙️ {collapsed ? "" : "Settings"}</a>
        <a href="#">🚪 {collapsed ? "" : "Logout"}</a>
      </div>

      {/* Main */}
      <div className="dashboard-container">
        {activeTab === "dashboard" && (
  <>
    <h1>⚡ Dashboard Overview</h1>

    {/* 🔹 Summary Bar (Clickable) */}
<div className="summary-bar">
  <div className="summary-item" onClick={() => openCardPopup("totalUsers")}>
    <h3>👥 Users</h3>
    <p>{users.length}</p>
  </div>
  <div className="summary-item" onClick={() => openCardPopup("activeUsers")}>
    <h3>✅ Active</h3>
    <p>5</p>
  </div>
  <div className="summary-item" onClick={() => openCardPopup("admins")}>
    <h3>👑 Admins</h3>
    <p>2</p>
  </div>
  <div className="summary-item" onClick={() => openCardPopup("reports")}>
    <h3>📊 Reports</h3>
    <p>12</p>
  </div>
</div>


    {/* Cards Grid */}
    {/* <div className="card-grid">
      <div className="dashboard-card" onClick={() => openCardPopup("totalUsers")}>
        <h2>{users.length}</h2><p>Total Users</p>
      </div>
      <div className="dashboard-card" onClick={() => openCardPopup("activeUsers")}>
        <h2>5</h2><p>Active Users</p>
      </div>
      <div className="dashboard-card" onClick={() => openCardPopup("admins")}>
        <h2>2</h2><p>Admins</p>
      </div>
    </div> */}
  </>
)}


        {activeTab === "users" && (
          <>
            <h1>👥 Users List</h1>
            <button className="add-btn" onClick={handleAddUser}>+ Add User</button>
            <table>
              <thead>
                <tr>
                  <th>UserID</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(([id, user]) => (
                  <tr key={id}>
                    <td>{id}</td>
                    <td>{user.fullName}</td>
                    <td>{user.email}</td>
                    <td>
                      <button className="action-btn edit-btn" onClick={() => handleEdit(id, user)}>Edit</button>
                      <button className="action-btn delete-btn" onClick={() => handleDelete(id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {activeTab === "settings" && (
          <>
            <h1>⚙️ Settings</h1>
            <div className="card-grid">
  <div className="dashboard-card" onClick={() => openCardPopup("security")}>
    <h2>🔒 Security</h2><p>Manage password, 2FA, and access control.</p>
  </div>
  <div className="dashboard-card" onClick={() => openCardPopup("darkmode")}>
    <h2>🌙 Dark Mode</h2>
    <p>{darkMode ? "Currently Dark" : "Currently Light"}</p>
  </div>
  <div className="dashboard-card" onClick={() => openCardPopup("activity")}>
    <h2>📊 Activity</h2><p>Recent logins, changes, and system activity.</p>
  </div>
</div>

          </>
        )}
      </div>

      {/* Popup Modal */}
      {showPopup && (
        <div className="popup-overlay" onClick={() => setShowPopup(false)}>
          <div className="popup" onClick={(e) => e.stopPropagation()}>
            {/* User Popups */}
            {popupType === "addUser" && (
              <>
                <h2>Add User</h2>
                <form onSubmit={handleSubmit}>
                  <input type="text" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} required />
                  <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                  <div className="popup-actions">
                    <button type="submit">Add User</button>
                    <button type="button" className="close-btn" onClick={() => setShowPopup(false)}>Cancel</button>
                  </div>
                </form>
              </>
            )}

            {popupType === "editUser" && (
              <>
                <h2>Edit User</h2>
                <form onSubmit={handleSubmit}>
                  <input type="text" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} required />
                  <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                  <div className="popup-actions">
                    <button type="submit">Update User</button>
                    <button type="button" className="close-btn" onClick={() => setShowPopup(false)}>Cancel</button>
                  </div>
                </form>
              </>
            )}

            {/* Card Popups */}
            {popupType === "totalUsers" && (
              <>
                <h2>👥 Total Users</h2>
                <p>You currently have <b>{users.length}</b> registered users.</p>
              </>
            )}
            {popupType === "activeUsers" && (
              <>
                <h2>✅ Active Users</h2>
                <p>Currently <b>5</b> users are active.</p>
              </>
            )}
            {popupType === "admins" && (
              <>
                <h2>👑 Admin Accounts</h2>
                <p>You have <b>2</b> admin accounts in the system.</p>
              </>
            )}
            {popupType === "security" && (
              <>
                <h2>🔒 Security Settings</h2>
                <p>Here you can manage passwords, enable 2FA, and monitor access logs.</p>
              </>
            )}
            {popupType === "darkmode" && (
              <>
                <h2>🌙 Dark Mode</h2>
                <button onClick={() => { setDarkMode(!darkMode); setShowPopup(false); }}>
                  {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                </button>
              </>
            )}
            {popupType === "activity" && (
              <>
                <h2>📊 Activity Log</h2>
                <p>Recent logins, changes, and system actions will be displayed here.</p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
