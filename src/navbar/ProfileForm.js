import React, { useState } from "react";
//import "./ProfileForm.css"; // <-- Import CSS file
import logo from "../image/profilepic.png"// adjust path if different

export default function ProfileForm() {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    bio: "",
    dob: "",
    profilePicture: null,
  });

  const calculateAge = (dob) => {
    if (!dob) return "";
    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Profile Data:", formData);
  };

  return (
    <form className="profile-form" onSubmit={handleSubmit}>
      <div className="logo-container">
        <img src={logo} alt="Profile Logo" className="profile-logo" />
      </div>
  
        <h2 className="form-title">Create Profile</h2>
  
    {/* rest of your inputs */}



      <label className="form-label">
        Name:
        <input
          className="form-input"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </label>

      <label className="form-label">
        Username:
        <input
          className="form-input"
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          required
        />
      </label>

      <label className="form-label">
        Email:
        <input
          className="form-input"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </label>

      <label className="form-label">
        Bio:
        <textarea
          className="form-textarea"
          name="bio"
          value={formData.bio}
          onChange={handleChange}
        />
      </label>

      <label className="form-label">
        Date of Birth:
        <input
          className="form-input"
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          required
        />
      </label>

      {formData.dob && (
        <p className="age-display">Age: {calculateAge(formData.dob)} years</p>
      )}

      <label className="form-label">
        Profile Picture:
        <input
          className="form-input"
          type="file"
          name="profilePicture"
          accept="image/*"
          onChange={handleChange}
        />
      </label>

      <button className="form-button" type="submit">Save Profile</button>
    </form>
  );
}
