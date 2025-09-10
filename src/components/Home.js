// Home.jsx
import React, { useState, useEffect } from 'react';
import Post from './Post';
import NewPostForm from './NewPostForm';

const Home = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // Simulated fetch — replace with Firebase / API call
    const mockPosts = [
      { id: 1, author: 'Alice', content: 'Hello from Alice!', likes: 5 },
      { id: 2, author: 'Bob', content: 'This is Bob’s post.', likes: 3 },
    ];
    setPosts(mockPosts);
  }, []);

  const addPost = (text) => {
    const newPost = {
      id: Date.now(),
      author: 'You',
      content: text,
      likes: 0,
    };
    setPosts([newPost, ...posts]);
  };

  const likePost = (id) => {
    setPosts(posts.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p));
  };

  return (
    <div className="container">
  <h1 className="title">Mini Social Feed</h1>
  <NewPostForm onAdd={addPost} />
  <div className="post-list">
    {posts.map(post => (
      <Post key={post.id} post={post} onLike={() => likePost(post.id)} />
    ))}
  </div>
</div>
    
  );
};

export default Home;
