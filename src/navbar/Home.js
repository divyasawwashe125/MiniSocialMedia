import React, { useState } from "react";
import { Link } from "react-router-dom";
import ContactUs from "../navbar/ContactUs";
import bg4 from "../image/bg4.avif";
import bg8 from "../image/bg8.avif";
import bg9 from "../image/bg9.png";
import { image } from "framer-motion/client";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig"; // adjust path if needed


const cards = [
  { id: 1, title: "Connect Instantly", text: "Connect instantly with friends and peers.", image: bg4 },
  { id: 2, title: "Share Updates", text: "Share your thoughts and updates in seconds.", image: bg8 },
  { id: 3, title: "Lightweight Platform", text: "A lightweight, fun platform built with React.", image: bg9 },
];

const Home = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for contacting us!");
    setFormData({ name: "", email: "", message: "" });
  };

  const [selectedCard, setSelectedCard] = useState(null);
  const openPopup = (card) => setSelectedCard(card);
  const closePopup = () => setSelectedCard(null);

  

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="brand"> 📱 MiniSocialMdia </div>
        <ul className="nav-links">
          <Link to="/" style={{ textDecoration: "none" }}>Home</Link>
          <Link to="/aboutus" style={{ textDecoration: "none" }}>About Us</Link>
          <Link to="/profileform" style={{ textDecoration: "none" }}>Profile</Link>
          <div className="chatb">
            <button>GetChat</button>
          </div>
        </ul>
      </nav>

      {/* Hero Section */}
      <article>
        <div className="content">
          <h1>
            Message <br />
            privately <br />
            <p>
              Simple, reliable, private messaging <br />
              and calling for free*, available all over the world.
            </p>
          </h1>

          <div className="buttons">
            <button className="get-app">
              <Link to="/login" style={{ textDecoration: "none" }}>Login</Link>
            </button>
            <button className="get-app">
              <Link to="/signin" style={{ textDecoration: "none" }}>SignIn</Link>
            </button>
          </div>
        </div>
      </article>

      {/* Cards */}
      <div className="app">
        <h1>Mini Social Media</h1>
        <div className="card-grid">
          {cards.map((card) => (
            <div
              key={card.id}
              className="card"
              onClick={() => openPopup(card)}
            >
              <img src={card.image} alt={card.title} />
              {/* <h2>{card.title}</h2>
              <p>{card.text}</p> */}
            </div>
          ))}
        </div>
        
        {/* Popup Modal */}
        {selectedCard && (
          <div className="popup-overlay" onClick={closePopup}>
            <div className="popup" onClick={(e) => e.stopPropagation()}>
              {/* <img src={selectedCard.image} alt={selectedCard.title} /> */}
              <h2>{selectedCard.title}</h2>
              <p>{selectedCard.text}</p>
              <button onClick={closePopup}>Close</button>
            </div>
          </div>
        )}
        <p>A lightweight, fun, and fast way to connect with friends.</p>
      </div>
      

      {/* About Section */}
      <article className="article">
        <div className="image"></div>
        <div className="about">
          <h1>About Us</h1>
          <p>
            Welcome to our mini social media platform! We’re a small team passionate
            about building community-driven experiences. Our mission is to bring
            people closer one post at a time.
          </p>
        </div>
      </article>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>© {new Date().getFullYear()} MiniSocialMedia. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default Home;
