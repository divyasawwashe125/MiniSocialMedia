import React, { useState } from "react";
import { db, auth } from "../../firebaseConfig";
import { ref, push } from "firebase/database";

export default function NewPost() {
  const [content, setContent] = useState("");

  const handlePost = () => {
    if (!content.trim()) return;
    const postRef = ref(db, "posts");
    push(postRef, {
      user: auth.currentUser?.email,
      content,
      likes: 0,
      dislikes: 0,
      timestamp: Date.now(),
    });
    setContent("");
  };

  return (
    <div className="new-post">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="What's on your mind?"
      />
      <button onClick={handlePost}>Post</button>
    </div>
  );
}
