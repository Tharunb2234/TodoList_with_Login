import React from "react";

export default function Dashboard() {
  const token = localStorage.getItem("token");

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Welcome to Dashboard</h1>
      <p>Your Token: {token ? "Logged In ✅" : "No Token ❌"}</p>
    </div>
  );
}
