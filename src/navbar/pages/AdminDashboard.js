import React, { useEffect, useState } from "react";
import { db } from "../../firebaseConfig";
import { ref, onValue, remove } from "firebase/database";
import "../style/AdminDashboard.css";



export default function AdminDashboard() {
  const [darkMode, setDarkMode] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");

  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [engagement, setEngagement] = useState({ likes: 0, comments: 0 });

  // Dark mode
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  // Fetch users
  useEffect(() => {
    const usersRef = ref(db, "users");
    onValue(usersRef, (snapshot) => {
      const data = snapshot.val();
      setUsers(data ? Object.entries(data).map(([id, val]) => ({ id, ...val })) : []);
    });
  }, []);

  // Fetch posts + engagement
  useEffect(() => {
    const postsRef = ref(db, "posts");
    onValue(postsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const postsArr = Object.entries(data).map(([id, val]) => ({ id, ...val }));
        setPosts(postsArr);

        const totalLikes = postsArr.reduce((sum, p) => sum + (p.likes || 0), 0);
        const totalComments = postsArr.reduce((sum, p) => sum + (p.comments || 0), 0);
        setEngagement({ likes: totalLikes, comments: totalComments });
      } else {
        setPosts([]);
        setEngagement({ likes: 0, comments: 0 });
      }
    });
  }, []);

  const handleDeleteUser = (id) => remove(ref(db, `users/${id}`));
  const handleDeletePost = (id) => remove(ref(db, `posts/${id}`));

  return (
    <div className={`dashboard-layout ${collapsed ? "collapsed" : ""}`}>
      {/* Sidebar */}
      <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-title">{collapsed ? "⚡" : "Admin Panel"}</h2>
          <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? "➡️" : "⬅️"}
          </button>
        </div>

        <nav>
          <ul>
            <li className={activeTab === "dashboard" ? "active" : ""} onClick={() => setActiveTab("dashboard")}>📊 {!collapsed && "Dashboard"}</li>
            <li className={activeTab === "users" ? "active" : ""} onClick={() => setActiveTab("users")}>👥 {!collapsed && "Users"}</li>
            <li className={activeTab === "posts" ? "active" : ""} onClick={() => setActiveTab("posts")}>📝 {!collapsed && "Posts"}</li>
            <li className={activeTab === "settings" ? "active" : ""} onClick={() => setActiveTab("settings")}>⚙️ {!collapsed && "Settings"}</li>
          </ul>
        </nav>

        <button className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="admin-header">
          <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
          <input type="text" placeholder="Search users or posts..." />
        </div>

        {/* Dashboard Cards */}
        {activeTab === "dashboard" && (
          <div className="analytics-grid">
            <div className="analytics-card"><h2>Total Users</h2><p>{users.length}</p></div>
            <div className="analytics-card"><h2>Total Posts</h2><p>{posts.length}</p></div>
            <div className="analytics-card"><h2>Engagement</h2><p>Likes: {engagement.likes}<br />Comments: {engagement.comments}</p></div>
          </div>
        )}

        {/* Users Cards */}
        {activeTab === "users" && (
          <div className="card-grid">
            {users.length > 0 ? (
              users.map((user) => (
                <div className="card" key={user.id}>
                  <h3>{user.username}</h3>
                  <p>{user.email}</p>
                  <div className="card-actions">
                    <button>Ban</button>
                    <button className="delete-btn" onClick={() => handleDeleteUser(user.id)}>Delete</button>
                  </div>
                </div>
              ))
            ) : <p>No users found.</p>}
          </div>
        )}

        {/* Posts Cards */}
        {activeTab === "posts" && (
          <div className="card-grid">
            {posts.length > 0 ? (
              posts.map((post) => (
                <div className="card" key={post.id}>
                  <h3>{post.author}</h3>
                  <p>{post.content}</p>
                  <small>Likes: {post.likes || 0}, Comments: {post.comments || 0}</small>
                  <div className="card-actions">
                    <button className="delete-btn" onClick={() => handleDeletePost(post.id)}>Delete</button>
                  </div>
                </div>
              ))
            ) : <p>No posts found.</p>}
          </div>
        )}

        {/* Settings */}
        {activeTab === "settings" && (
          <div className="card">
            <h3>Settings</h3>
            <p>🔒 Change password</p>
            <p>🎨 Theme options</p>
            <p>📊 Export analytics</p>
          </div>
        )}

        <footer>Realtime updates powered by Firebase 🔥</footer>
      </main>
    </div>
  );
}
