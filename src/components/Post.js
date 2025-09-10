// Post.jsx
import React from 'react';

const Post = ({ post, onLike }) => (
//   <div className="border rounded p-3">
//     <div className="font-semibold">{post.author}</div>
//     <div className="my-2">{post.content}</div>
//     <button onClick={onLike} className="text-blue-600">
//       Like ({post.likes})
//     </button>
//   </div>
// in Post.jsx
<div className="post">
  <div className="post-author">{post.author}</div>
  <div className="post-content">{post.content}</div>
  <button className="like-button" onClick={onLike}>
    Like ({post.likes})
  </button>
</div>

);

export default Post;

