import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const getAvatarColor = (name = "") => {
  const colors = [
    ["#dbeafe", "#2563eb"], ["#ede9fe", "#7c3aed"], ["#fce7f3", "#db2777"],
    ["#dcfce7", "#16a34a"], ["#fef9c3", "#ca8a04"], ["#ffedd5", "#ea580c"],
    ["#e0f2fe", "#0284c7"], ["#f1f5f9", "#475569"],
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
};

function ContactDetails(props) {
  const location = useLocation();
  const { name, email } = location.state.contact;
  const [backHover, setBackHover] = useState(false);

  const initials = (name || "?")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const [bgColor, textColor] = getAvatarColor(name);

  return (
    <div style={{
      minHeight: "70vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 16px",
    }}>
      <div style={{
        background: "#ffffff",
        borderRadius: "24px",
        padding: "48px 40px",
        width: "100%",
        maxWidth: "420px",
        boxShadow: "0 12px 48px rgba(15,23,42,0.12)",
        border: "1px solid #f1f5f9",
        textAlign: "center",
      }}>
        {/* Avatar */}
        <div style={{
          width: "88px", height: "88px",
          borderRadius: "26px",
          background: bgColor,
          color: textColor,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 800,
          fontSize: "28px",
          letterSpacing: "0.04em",
          margin: "0 auto 24px",
          boxShadow: `0 8px 24px ${bgColor}`,
        }}>
          {initials}
        </div>

        {/* Name */}
        <div style={{
          fontWeight: 800,
          fontSize: "24px",
          color: "#1e293b",
          marginBottom: "8px",
          letterSpacing: "-0.01em",
        }}>
          {name}
        </div>

        {/* Email pill */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "7px",
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
          borderRadius: "20px",
          padding: "8px 18px",
          marginBottom: "32px",
        }}>
          <i className="envelope outline icon" style={{ color: "#3b82f6", fontSize: "13px", margin: 0 }}></i>
          <span style={{ color: "#475569", fontSize: "14px", fontWeight: 500 }}>{email}</span>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "#f1f5f9", marginBottom: "28px" }}></div>

        {/* Info rows */}
        <div style={{ textAlign: "left", marginBottom: "32px" }}>
          {[
            { label: "Full Name", value: name, icon: "user outline" },
            { label: "Email Address", value: email, icon: "envelope outline" },
          ].map(({ label, value, icon }) => (
            <div key={label} style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              padding: "12px 0",
              borderBottom: "1px solid #f8fafc",
            }}>
              <div style={{
                width: "36px", height: "36px",
                borderRadius: "10px",
                background: "#eff6ff",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <i className={`${icon} icon`} style={{ color: "#3b82f6", fontSize: "13px", margin: 0 }}></i>
              </div>
              <div>
                <div style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
                <div style={{ fontSize: "14px", color: "#1e293b", fontWeight: 600, marginTop: "1px" }}>{value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Back button */}
        <Link to="/" style={{ textDecoration: "none" }}>
          <button
            onMouseEnter={() => setBackHover(true)}
            onMouseLeave={() => setBackHover(false)}
            style={{
              width: "100%",
              padding: "13px",
              borderRadius: "12px",
              background: backHover ? "#f1f5f9" : "#f8fafc",
              border: "1.5px solid #e2e8f0",
              color: "#475569",
              fontWeight: 600,
              fontSize: "14px",
              cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              gap: "8px",
              transition: "all 0.18s ease",
            }}
          >
            <i className="arrow left icon" style={{ margin: 0, fontSize: "13px" }}></i>
            Back to Contacts
          </button>
        </Link>
      </div>
    </div>
  );
}

export default ContactDetails;