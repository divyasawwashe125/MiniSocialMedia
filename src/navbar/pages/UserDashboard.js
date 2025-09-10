// src/UserDashboard.js
import React, { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import RightSidebar from "../../components/RightSidebar";
import NewPost from "../../components/NewPost";
import PostCard from "../../components/PostCard";
import MessagesPanel from "../../components/MessagesPanel";
import "../style/UserDashboard.css";

import { db, auth } from "../../firebaseConfig";
import { ref, onValue } from "firebase/database";

export default function UserDashboard() {
  const [userData, setUserData] = useState(null);
  const [posts, setPosts] = useState([]);
  const [usersMap, setUsersMap] = useState({});
  const [online, setOnline] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  // fetch current user profile & redirect if not signed in
  useEffect(() => {
    const unsubscribeAuth = auth.onAuthStateChanged((user) => {
      if (!user) {
        // handle redirect to login in your app route if needed
        setUserData(null);
      } else {
        // load user profile
        const userRef = ref(db, `users/${user.uid}`);
        onValue(userRef, (snap) => {
          if (snap.exists()) setUserData({ uid: user.uid, ...snap.val() });
          else setUserData({ uid: user.uid, email: user.email });
        });
      }
    });
    return () => unsubscribeAuth();
  }, []);

  // load all users into a map for showing names
  useEffect(() => {
    const usersRef = ref(db, "users");
    const off = onValue(usersRef, (snap) => {
      const u = snap.val() || {};
      setUsersMap(u);
      // suggestions & online simple derivation
      setSuggestions(Object.values(u).slice(0, 6).map((x) => x.username || x.fullName || "user"));
      setOnline(Object.values(u).filter((v) => v.online).map((v) => v.fullName || v.username || "user"));
    });
    return () => off();
  }, []);

  // realtime posts (ordered by timestamp descending)
  useEffect(() => {
    const postsRef = ref(db, "posts");
    const off = onValue(postsRef, (snap) => {
      const val = snap.val() || {};
      const arr = Object.entries(val).map(([id, p]) => ({
        id,
        ...p,
        authorName: (p.userId && (usersMap[p.userId]?.fullName || usersMap[p.userId]?.username)) || p.authorName,
      }));
      arr.sort((a, b) => b.timestamp - a.timestamp);
      setPosts(arr);
    });
    return () => off();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [usersMap]);

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="feed">
        <div className="header-card card">
          <h1>User Dashboard</h1>
          <p><strong>Name:</strong> {userData?.fullName || userData?.email || "Guest"}</p>
          <p style={{ marginTop: 6 }}><strong>Email:</strong> {userData?.email || "—"}</p>
        </div>

        <NewPost onPosted={() => { /* optional callback */ }} />

        <div style={{ marginBottom: 10, fontWeight: 700, color: "#0f172a" }}>Feed</div>
        {posts.length === 0 ? <div className="card" style={{ padding: 20 }}>No posts yet</div> :
          posts.map((p) => <PostCard key={p.id} post={p} />)
        }

        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 10 }}>
          <button className="logout">Logout</button>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <RightSidebar online={online} suggestions={suggestions} />
        <MessagesPanel />
      </div>
    </div>
  );
}
