import React, { useState } from "react";
import "./style/ContactUs.css";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now just log the data (replace with API call if needed)
    console.log("Form submitted:", formData);
    alert("Thank you for contacting us!");
    setFormData({ name: "", email: "", message: "" }); // clear form
  };

  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      <p>We'd love to hear from you! Fill out the form below.</p>
      
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Name:
          <input 
            type="text" 
            name="name"
            value={formData.name} 
            onChange={handleChange}
            required 
          />
        </label>

        <label>
          Email:
          <input 
            type="email" 
            name="email"
            value={formData.email} 
            onChange={handleChange}
            required 
          />
        </label>

        <label>
          Message:
          <textarea 
            name="message"
            rows="5"
            value={formData.message} 
            onChange={handleChange}
            required 
          />
        </label>

        <button type="submit" className="btn-submit">Send Message</button>
      </form>
    </div>
  );
}
