import React, { useState } from "react";

export default function MessagesPanel() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const sendMessage = () => {
    if (!text.trim()) return;
    setMessages([...messages, { user: "Me", text }]);
    setText("");
  };

  return (
    <div className="messages-panel">
      <h2>Messages</h2>
      <div className="chat-box">
        {messages.map((m, i) => (
          <div key={i}>
            <strong>{m.user}: </strong>
            {m.text}
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
