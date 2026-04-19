import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className="contact">
      <div className="contact-card">

        <h1 className="contact-title">Contact Us</h1>

        {/* DETAILS */}
        <div className="contact-details">
          <div className="detail-item">
            <span>📍</span>
            <p>Pune, Maharashtra, India</p>
          </div>
          <div className="detail-item">
            <span>📞</span>
            <p>+91 98765 43210</p>
          </div>
          <div className="detail-item">
            <span>✉️</span>
            <p>raadhya.jewels@gmail.com</p>
          </div>
        </div>

        <hr className="divider" />

        {/* STATUS */}
        {status === "success" && <div className="msg success">Message sent! We'll get back to you soon.</div>}
        {status === "error" && <div className="msg error">Could not send. Please try again.</div>}
        {typeof status === "string" && !["success","error","loading"].includes(status) && (
          <div className="msg error">{status}</div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="contact-form">
          <input type="text" name="name" placeholder="Your Name"
            value={form.name} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Your Email"
            value={form.email} onChange={handleChange} required />
          <textarea name="message" placeholder="Your Message" rows={5}
            value={form.message} onChange={handleChange} required />
          <button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Sending…" : "Send Message"}
          </button>
        </form>

      </div>
    </main>
  );
}

export default Contact;
