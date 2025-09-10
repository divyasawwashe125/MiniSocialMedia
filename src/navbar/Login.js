import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, database } from "../firebaseConfig"; // Ensure database is exported from firebaseConfig.js
import { ref, get } from "firebase/database";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // 1. Sign in with Firebase Auth
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 2. Fetch user role from Realtime Database
      const userRef = ref(database, `users/${user.uid}`);
      const snapshot = await get(userRef);

      if (snapshot.exists()) {
        const userData = snapshot.val();
        const role = userData.role || "user"; // default role

        // 3. Navigate based on role
        if (role === "admin") {
          navigate("/AdminDashboard");
        } else {
          navigate("/UserDashboard");
        }
      } else {
        setError("User record not found in database.");
      }
    } catch (err) {
      console.error("Login Error:", err);
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2 className="login-heading">Welcome Back 👋</h2>
        <p className="login-subtitle">Login to continue to House Rental System</p>

        <form onSubmit={handleLogin} className="login-form">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit">Login</button>
        </form>

        <p className="signup-link">
          Don’t have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>

      {/* Inline CSS */}
      <style>{`
        .login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #FFDEE9, #B5FFFC);
          font-family: Arial, sans-serif;
        }

        .login-container {
          width: 100%;
          max-width: 380px;
          background: #fff;
          padding: 35px 30px;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
          text-align: center;
        }

        .login-heading {
          color: #333;
          margin-bottom: 8px;
          font-size: 26px;
          font-weight: 700;
        }

        .login-subtitle {
          color: #666;
          font-size: 14px;
          margin-bottom: 25px;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .login-form input {
          padding: 12px 15px;
          font-size: 15px;
          border-radius: 8px;
          border: 1px solid #ddd;
          background-color: #f9f9f9;
          transition: all 0.25s ease;
        }

        .login-form input:focus {
          outline: none;
          border-color: #2575fc;
          box-shadow: 0 0 5px rgba(37,117,252,0.5);
        }

        .login-form button {
          padding: 12px;
          font-size: 16px;
          background: linear-gradient(90deg, #6a11cb, #2575fc);          
          color: #fff;
          border: none;
          border-radius: 25px;
          font-weight: bold;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .login-form button:hover {
          background: linear-gradient(90deg, #2575fc, #6a11cb);
        }

        .login-error {
          color: red;
          font-size: 14px;
          margin: -8px 0 -2px 0;
        }

        .signup-link {
          margin-top: 20px;
          font-size: 14px;
          color: #444;
        }

        .signup-link a {
          color: #2575fc;
          font-weight: bold;
          text-decoration: none;
        }

        .signup-link a:hover {
          color: #6a11cb;
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}