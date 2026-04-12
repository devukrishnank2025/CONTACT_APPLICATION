import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Generate a consistent color from a name string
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

function ContactCard({ contact, removeContact }) {
  const [hovered, setHovered] = useState(false);
  const [deleteHover, setDeleteHover] = useState(false);
  const [editHover, setEditHover] = useState(false);

  const id = contact.id;
  const initials = (contact.name || "?")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const [bgColor, textColor] = getAvatarColor(contact.name);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#ffffff",
        borderRadius: "16px",
        padding: "18px 20px",
        display: "flex",
        alignItems: "center",
        gap: "16px",
        marginBottom: "12px",
        boxShadow: hovered
          ? "0 8px 30px rgba(15,23,42,0.12)"
          : "0 2px 10px rgba(15,23,42,0.06)",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        transition: "all 0.22s cubic-bezier(0.4, 0, 0.2, 1)",
        border: `1px solid ${hovered ? "#e2e8f0" : "#f1f5f9"}`,
        cursor: "default",
        position: "relative",
      }}
    >
      {/* Avatar */}
      <Link
        to={`/contact/${id}`}
        state={{ contact }}
        style={{ textDecoration: "none", flexShrink: 0 }}
      >
        <div style={{
          width: "48px", height: "48px",
          borderRadius: "14px",
          background: bgColor,
          color: textColor,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 700, fontSize: "15px",
          letterSpacing: "0.04em",
          transition: "transform 0.18s ease",
          transform: hovered ? "scale(1.06)" : "scale(1)",
        }}>
          {initials}
        </div>
      </Link>

      {/* Info */}
      <Link
        to={`/contact/${id}`}
        state={{ contact }}
        style={{ textDecoration: "none", flex: 1, minWidth: 0 }}
      >
        <div style={{
          fontWeight: 700,
          fontSize: "15px",
          color: "#1e293b",
          marginBottom: "3px",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}>
          {contact.name}
        </div>
        <div style={{
          fontSize: "13px",
          color: "#94a3b8",
          fontWeight: 400,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          display: "flex",
          alignItems: "center",
          gap: "5px",
        }}>
          <i className="envelope outline icon" style={{ fontSize: "11px", margin: 0 }}></i>
          {contact.email}
        </div>
      </Link>

      {/* Actions — fade in on hover */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        opacity: hovered ? 1 : 0,
        transform: hovered ? "translateX(0)" : "translateX(8px)",
        transition: "all 0.2s ease",
        pointerEvents: hovered ? "auto" : "none",
      }}>
        {/* Edit */}
        <Link to={`/edit/${id}`} state={{ contact }} style={{ textDecoration: "none" }}>
          <button
            onMouseEnter={() => setEditHover(true)}
            onMouseLeave={() => setEditHover(false)}
            style={{
              width: "34px", height: "34px",
              border: `1px solid ${editHover ? "#3b82f6" : "#e2e8f0"}`,
              borderRadius: "10px",
              background: editHover ? "#eff6ff" : "#f8fafc",
              color: editHover ? "#3b82f6" : "#64748b",
              cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.15s ease",
              padding: 0,
            }}
            title="Edit contact"
          >
            <i className="pencil alternate icon" style={{ fontSize: "12px", margin: 0 }}></i>
          </button>
        </Link>

        {/* Delete */}
        <button
          onMouseEnter={() => setDeleteHover(true)}
          onMouseLeave={() => setDeleteHover(false)}
          onClick={() => removeContact(id)}
          style={{
            width: "34px", height: "34px",
            border: `1px solid ${deleteHover ? "#ef4444" : "#e2e8f0"}`,
            borderRadius: "10px",
            background: deleteHover ? "#fef2f2" : "#f8fafc",
            color: deleteHover ? "#ef4444" : "#64748b",
            cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.15s ease",
            padding: 0,
          }}
          title="Remove contact"
        >
          <i className="trash alternate outline icon" style={{ fontSize: "12px", margin: 0 }}></i>
        </button>
      </div>
    </div>
  );
}

export default ContactCard;