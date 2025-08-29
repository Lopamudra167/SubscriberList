import { useState } from "react";
import "./index.css";

function Subscriber() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    setSubmitted(true);
  };

  return (
    <div className="container">
      <h1 className="heading">Stay Connected With Us</h1>

      {!submitted ? (
        <form className="details" onSubmit={handleSubmit}>
          <div className="name">
            <label className="label">Name:</label>
            <input
              type="text"
              name="name"
              placeholder="Name"
              required
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="email">
            <label className="label">Email:</label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <button className="btn">Submit</button>
        </form>
      ) : (
        <p className="thankyou">
          ✅ Thanks for subscribing <b>{formData.name}</b> with{" "}
          <b>{formData.email}</b>! You’re now part of our subscriber list 🎉
        </p>
      )}
    </div>
  );
}

export default Subscriber;
