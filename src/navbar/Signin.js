import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, database } from "../firebaseConfig";
import { ref, set } from "firebase/database";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [bio, setBio] = useState("");
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      // 1. Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 2. Store user info in Realtime Database
      await set(ref(database, "users/" + user.uid), {
        fullname,
        email,
        role,
        bio,
      });

      // 3. Redirect to dashboard
      navigate("/UserDashboard");
    } catch (err) {
      console.error("Signup Error:", err);
      setError(err.message);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-container">
        <h2 className="signup-heading">Create Account ✨</h2>
        <p className="signup-subtitle">Join our House Rental System</p>

        <form onSubmit={handleSignup} className="signup-form">
          <input
            type="text"
            placeholder="Full Name"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Create Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <textarea
            placeholder="Write a short bio..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />

          <select value={role} onChange={(e) => setRole(e.target.value)} required>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          {error && <p className="signup-error">{error}</p>}

          <button type="submit">Sign Up</button>
        </form>

        <p className="login-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>

      {/* Internal CSS */}
      <style>{`
        .signup-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #ffecd2, #fcb69f);
          font-family: Arial, sans-serif;
        }

        .signup-container {
          width: 100%;
          max-width: 420px;
          background: #fff;
          padding: 35px 30px;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
          text-align: center;
        }

        .signup-heading {
          color: #333;
          margin-bottom: 8px;
          font-size: 26px;
          font-weight: 700;
        }

        .signup-subtitle {
          color: #666;
          font-size: 14px;
          margin-bottom: 25px;
        }

        .signup-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .signup-form input,
        .signup-form textarea,
        .signup-form select {
          padding: 12px 15px;
          font-size: 15px;
          border-radius: 8px;
          border: 1px solid #ddd;
          background-color: #f9f9f9;
          transition: all 0.25s ease;
        }

        .signup-form textarea {
          resize: none;
          height: 70px;
        }

        .signup-form input:focus,
        .signup-form textarea:focus,
        .signup-form select:focus {
          outline: none;
          border-color: #fcb69f;
          box-shadow: 0 0 5px rgba(252,182,159,0.6);
        }

        .signup-form button {
          padding: 12px;
          font-size: 16px;
          background: linear-gradient(90deg, #ff9a9e, #fad0c4);
          color: #fff;
          border: none;
          border-radius: 25px;
          font-weight: bold;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .signup-form button:hover {
          background: linear-gradient(90deg, #fad0c4, #ff9a9e);
        }

        .signup-error {
          color: red;
          font-size: 14px;
          margin: -6px 0 -2px 0;
        }

        .login-link {
          margin-top: 20px;
          font-size: 14px;
          color: #444;
        }

        .login-link a {
          color: #ff758c;
          font-weight: bold;
          text-decoration: none;
        }

        .login-link a:hover {
          color: #ff416c;
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}