import React, { useState, useEffect } from "react";
import { db, auth } from "../../firebaseConfig";  // ✅ import auth also
import { ref, onValue, push, remove } from "firebase/database";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

import "../style/UserDashboard.css";

export default function UserDashboard() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [activeTab, setActiveTab] = useState("feed");
  const [friends, setFriends] = useState([]);

  const navigate = useNavigate();

  // ✅ Fetch posts
  useEffect(() => {
    const postsRef = ref(db, "posts");
    onValue(postsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const postList = Object.entries(data).map(([id, value]) => ({
          id,
          ...value,
        }));
        setPosts(postList.reverse());
      } else {
        setPosts([]);
      }
    });
  }, []);

  // ✅ Fetch friends
  useEffect(() => {
    const friendsRef = ref(db, "friends");
    onValue(friendsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const friendList = Object.entries(data).map(([id, value]) => ({
          id,
          ...value,
        }));
        setFriends(friendList);
      } else {
        setFriends([]);
      }
    });
  }, []);

  // ✅ Add new post
  const handleAddPost = () => {
    if (newPost.trim() !== "") {
      const postsRef = ref(db, "posts");
      push(postsRef, {
        content: newPost,
        createdAt: new Date().toLocaleString(),
      });
      setNewPost("");
    }
  };

  // ✅ Delete post
  const handleDeletePost = (id) => {
    remove(ref(db, "posts/" + id));
  };

  // ✅ Logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error.message);
    }
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="profile-card">
          <img
            src="https://i.pravatar.cc/100"
            alt="User Avatar"
            className="avatar"
          />
          <h3>Divya Shankar</h3>
          <p>@divya</p>
        </div>

        <ul>
          <li
            className={activeTab === "feed" ? "active" : ""}
            onClick={() => setActiveTab("feed")}
          >
            🏠 Feed
          </li>
          <li
            className={activeTab === "friends" ? "active" : ""}
            onClick={() => setActiveTab("friends")}
          >
            👥 Friends
          </li>
          {/* <li
            className={activeTab === "settings" ? "active" : ""}
            onClick={() => setActiveTab("settings")}
          >
            ⚙️ Settings
          </li> */}
          <li onClick={handleLogout}>🚪 Logout</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* FEED */}
        {activeTab === "feed" && (
          <>
            <header className="dashboard-header">
              <h1>👤 User Dashboard</h1>
            </header>

            <div className="post-box">
              <textarea
                placeholder="What's on your mind?"
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
              />
              <button onClick={handleAddPost}>Post</button>
            </div>

            <div className="posts-list">
              {posts.length > 0 ? (
                posts.map((post) => (
                  <div className="post-card" key={post.id}>
                    <p>{post.content}</p>
                    <span className="timestamp">{post.createdAt}</span>
                    <button
                      className="delete-btn"
                      onClick={() => handleDeletePost(post.id)}
                    >
                      ❌
                    </button>
                  </div>
                ))
              ) : (
                <p className="no-posts">
                  No posts yet. Start by writing something!
                </p>
              )}
            </div>
          </>
        )}

        {/* FRIENDS */}
        {activeTab === "friends" && (
          <div className="friends-section">
            <h2>👥 Your Friends</h2>
            {friends.length > 0 ? (
              <ul>
                {friends.map((friend) => (
                  <li key={friend.id}>
                    {friend.name} ({friend.email})
                  </li>
                ))}
              </ul>
            ) : (
              <p>No friends added yet.</p>
            )}
          </div>
        )}

        {/* SETTINGS */}
        {/* {activeTab === "settings" && (
          <div className="settings-section">
            <h2>⚙️ Settings</h2>
            <div className="settings-cards">
              <div className="settings-card">
                <h3>🔒 Security</h3>
                <p>Manage password and 2FA settings</p>
              </div>
              <div className="settings-card">
                <h3>✏️ Edit Profile</h3>
                <p>Update your name, bio, and avatar</p>
              </div>
              <div className="settings-card">
                <h3>🔐 Privacy</h3>
                <p>Control who can see your posts and profile</p>
              </div>
            </div>
          </div>
        )} */}
      </main>
    </div>
  );
}
