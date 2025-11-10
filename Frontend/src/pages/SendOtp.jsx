import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function SendOtp() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const sendOtp = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/send-otp", { email });
      setMessage(res.data.message);
      navigate("/verify", { state: { email } });
    } catch (err) {
      setMessage(err.response?.data?.error || "Error sending OTP");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Email OTP Login</h2>
      <form onSubmit={sendOtp}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br /><br />
        <button type="submit">Send OTP</button>
      </form>
      <p>{message}</p>
    </div>
  );
}
