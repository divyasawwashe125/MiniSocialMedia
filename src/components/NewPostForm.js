// NewPostForm.jsx
import React, { useState } from 'react';

const NewPostForm = ({ onAdd }) => {
  const [text, setText] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <textarea
        rows="3"
        className="w-full p-2 border rounded mb-2"
        placeholder="What's on your mind?"
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Post
      </button>
    </form>
  );
};

export default NewPostForm;
