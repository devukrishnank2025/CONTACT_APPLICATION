import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddContact = ({ addFunc }) => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [nameFocused, setNameFocused] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [submitHover, setSubmitHover] = useState(false);
  const [cancelHover, setCancelHover] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const add = async (e) => {
    e.preventDefault();
    if (formData.name === "" || formData.email === "") {
      alert("All fields required");
      return;
    }
    setLoading(true);
    await addFunc(formData);
    setFormData({ name: "", email: "" });
    setLoading(false);
    navigate("/");
  };

  const inputStyle = (focused) => ({
    width: "100%",
    padding: "13px 16px 13px 44px",
    borderRadius: "12px",
    border: `1.5px solid ${focused ? "#3b82f6" : "#e2e8f0"}`,
    background: focused ? "#fff" : "#f8fafc",
    fontSize: "14px",
    color: "#1e293b",
    outline: "none",
    boxShadow: focused ? "0 0 0 3px rgba(59,130,246,0.12)" : "none",
    transition: "all 0.2s ease",
    boxSizing: "border-box",
  });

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
        maxWidth: "460px",
        boxShadow: "0 12px 48px rgba(15,23,42,0.12)",
        border: "1px solid #f1f5f9",
      }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div style={{
            width: "60px", height: "60px",
            borderRadius: "18px",
            background: "linear-gradient(135deg, #eff6ff, #eef2ff)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 16px",
            boxShadow: "0 4px 14px rgba(99,102,241,0.15)",
          }}>
            <i className="user plus icon" style={{ color: "#6366f1", fontSize: "22px", margin: 0 }}></i>
          </div>
          <div style={{ fontWeight: 800, fontSize: "22px", color: "#1e293b", marginBottom: "6px" }}>
            Add New Contact
          </div>
          <div style={{ fontSize: "13px", color: "#94a3b8" }}>
            Fill in the details below to add a new contact
          </div>
        </div>

        {/* Form */}
        <form onSubmit={add}>
          {/* Name Field */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{
              display: "block",
              fontSize: "12px",
              fontWeight: 700,
              color: "#64748b",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              marginBottom: "8px",
            }}>
              Full Name
            </label>
            <div style={{ position: "relative" }}>
              <i className="user outline icon" style={{
                position: "absolute",
                left: "14px",
                top: "50%",
                transform: "translateY(-50%)",
                color: nameFocused ? "#3b82f6" : "#94a3b8",
                fontSize: "14px",
                margin: 0,
                transition: "color 0.15s ease",
                zIndex: 1,
              }}></i>
              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setNameFocused(true)}
                onBlur={() => setNameFocused(false)}
                style={inputStyle(nameFocused)}
              />
            </div>
          </div>

          {/* Email Field */}
          <div style={{ marginBottom: "32px" }}>
            <label style={{
              display: "block",
              fontSize: "12px",
              fontWeight: 700,
              color: "#64748b",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              marginBottom: "8px",
            }}>
              Email Address
            </label>
            <div style={{ position: "relative" }}>
              <i className="envelope outline icon" style={{
                position: "absolute",
                left: "14px",
                top: "50%",
                transform: "translateY(-50%)",
                color: emailFocused ? "#3b82f6" : "#94a3b8",
                fontSize: "14px",
                margin: 0,
                transition: "color 0.15s ease",
                zIndex: 1,
              }}></i>
              <input
                type="email"
                name="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setEmailFocused(true)}
                onBlur={() => setEmailFocused(false)}
                style={inputStyle(emailFocused)}
              />
            </div>
          </div>

          {/* Buttons */}
          <button
            type="submit"
            onMouseEnter={() => setSubmitHover(true)}
            onMouseLeave={() => setSubmitHover(false)}
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              borderRadius: "12px",
              background: loading
                ? "#93c5fd"
                : submitHover
                  ? "linear-gradient(135deg, #2563eb, #4f46e5)"
                  : "linear-gradient(135deg, #3b82f6, #6366f1)",
              color: "#fff",
              border: "none",
              cursor: loading ? "not-allowed" : "pointer",
              fontWeight: 700,
              fontSize: "15px",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
              boxShadow: submitHover && !loading ? "0 6px 20px rgba(99,102,241,0.4)" : "0 3px 12px rgba(99,102,241,0.25)",
              transform: submitHover && !loading ? "translateY(-1px)" : "translateY(0)",
              transition: "all 0.2s ease",
              marginBottom: "10px",
            }}
          >
            {loading ? (
              <><i className="spinner loading icon" style={{ margin: 0 }}></i> Saving...</>
            ) : (
              <><i className="check icon" style={{ margin: 0 }}></i> Save Contact</>
            )}
          </button>

          <button
            type="button"
            onMouseEnter={() => setCancelHover(true)}
            onMouseLeave={() => setCancelHover(false)}
            onClick={() => navigate("/")}
            style={{
              width: "100%",
              padding: "13px",
              borderRadius: "12px",
              background: cancelHover ? "#f1f5f9" : "#f8fafc",
              border: "1.5px solid #e2e8f0",
              color: "#64748b",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "14px",
              transition: "all 0.18s ease",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
            }}
          >
            <i className="arrow left icon" style={{ margin: 0, fontSize: "13px" }}></i>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddContact;