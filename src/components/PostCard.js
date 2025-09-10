import React, { useState } from "react";
import { db } from "../../firebaseConfig";
import { ref, update, push } from "firebase/database";

export default function PostCard({ id, post }) {
  const [comment, setComment] = useState("");

  const handleLike = () => {
    update(ref(db, "posts/" + id), { likes: (post.likes || 0) + 1 });
  };

  const handleDislike = () => {
    update(ref(db, "posts/" + id), { dislikes: (post.dislikes || 0) + 1 });
  };

  const handleComment = () => {
    if (!comment.trim()) return;
    push(ref(db, `posts/${id}/comments`), {
      user: "Someone",
      text: comment,
    });
    setComment("");
  };

  return (
    <div className="post-card">
      <div className="post-author">{post.user}</div>
      <span className="post-time">
        {new Date(post.timestamp).toLocaleString()}
      </span>
      <p>{post.content}</p>

      <button className="like-btn" onClick={handleLike}>
        👍 {post.likes || 0}
      </button>
      <button className="like-btn" onClick={handleDislike}>
        👎 {post.dislikes || 0}
      </button>

      <div className="comments-section">
        {post.comments &&
          Object.values(post.comments).map((c, i) => (
            <div key={i} className="comment">
              <strong>{c.user}: </strong> {c.text}
            </div>
          ))}

        <div className="comment-input">
          <input
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write a comment..."
          />
          <button onClick={handleComment}>Send</button>
        </div>
      </div>
    </div>
  );
}
