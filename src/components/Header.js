import React from "react";

function Header() {
  return (
    <div style={{
      background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
      borderRadius: "16px",
      padding: "18px 28px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      boxShadow: "0 4px 24px rgba(15,23,42,0.18)",
      marginBottom: "0",
    }}>
      {/* Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        <div style={{
          width: "40px", height: "40px",
          borderRadius: "12px",
          background: "linear-gradient(135deg, #3b82f6, #6366f1)",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 2px 10px rgba(99,102,241,0.4)",
        }}>
          <i className="address book icon" style={{ color: "#fff", fontSize: "16px", margin: 0 }}></i>
        </div>
        <div>
          <div style={{
            color: "#f8fafc",
            fontWeight: 700,
            fontSize: "17px",
            letterSpacing: "0.01em",
            lineHeight: 1.2,
          }}>
            Contact Manager
          </div>
          <div style={{ color: "#94a3b8", fontSize: "11px", letterSpacing: "0.05em", marginTop: "1px" }}>
            YOUR PERSONAL DIRECTORY
          </div>
        </div>
      </div>

      {/* Right badge */}
      <div style={{
        background: "rgba(99,102,241,0.15)",
        border: "1px solid rgba(99,102,241,0.3)",
        borderRadius: "20px",
        padding: "5px 14px",
        display: "flex",
        alignItems: "center",
        gap: "6px",
      }}>
        <div style={{
          width: "7px", height: "7px", borderRadius: "50%",
          background: "#4ade80",
          boxShadow: "0 0 6px #4ade80",
        }}></div>
        <span style={{ color: "#cbd5e1", fontSize: "12px", fontWeight: 500 }}>Active</span>
      </div>
    </div>
  );
}

export default Header;