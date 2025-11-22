"use client";

import { useEffect, useState } from "react";
import { getRole } from "../products/utils/roles";

export default function DashboardPage({ Component }) {
  const [role, setRole] = useState("");

  useEffect(() => {
    setRole(getRole());
  }, []);

  if (role !== "manager") {
    return (
      <h1
        style={{
          color: "red",
          textAlign: "center",
          marginTop: "40px",
          fontSize: "28px",
          fontWeight: "bold",
        }}
      >
        Access Denied! Managers Only
      </h1>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f3f4f6",
        justifyContent: "center",
        alignItems: "center", // Center vertically
      }}
    >
      <div
        style={{
          flex: 0.8,
          padding: "40px",
          background: "white",
          borderRadius: "16px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
          textAlign: "center", // Center text horizontally
        }}
      >
        {Component ? (
          <Component />
        ) : (
          <h2
            style={{
              fontSize: "32px",
              fontWeight: "700",
              color: "#1f2937", // nice dark gray
              letterSpacing: "1px",
            }}
          >
            Welcome to Dashboard
          </h2>
        )}
      </div>
    </div>
  );
}
