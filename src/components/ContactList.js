import React, { useState } from 'react';
import ContactCard from './ContactCard';
import { Link } from 'react-router-dom';

function ContactList(props) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [addHover, setAddHover] = useState(false);

  const getSearch = (e) => {
    props.searchSet(e.target.value);
  };

  const contactList = props.contacts.map((contact) => (
    <ContactCard
      key={contact.id}
      contact={contact}
      removeContact={(id) => props.removeContactParent(id)}
    />
  ));

  const isEmpty = props.contacts.length === 0;

  return (
    <div style={{ marginTop: "28px" }}>

      {/* Top bar: Search + Add */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        marginBottom: "24px",
      }}>
        {/* Search */}
        <div style={{
          flex: 1,
          position: "relative",
        }}>
          <i className="search icon" style={{
            position: "absolute",
            left: "14px",
            top: "50%",
            transform: "translateY(-50%)",
            color: searchFocused ? "#3b82f6" : "#94a3b8",
            fontSize: "14px",
            transition: "color 0.15s ease",
            zIndex: 1,
          }}></i>
          <input
            type="text"
            value={props.searchTerm}
            onChange={getSearch}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            placeholder="Search contacts..."
            style={{
              width: "100%",
              padding: "12px 16px 12px 42px",
              borderRadius: "12px",
              border: `1.5px solid ${searchFocused ? "#3b82f6" : "#e2e8f0"}`,
              background: "#ffffff",
              fontSize: "14px",
              color: "#1e293b",
              outline: "none",
              boxShadow: searchFocused
                ? "0 0 0 3px rgba(59,130,246,0.12)"
                : "0 1px 4px rgba(15,23,42,0.06)",
              transition: "all 0.2s ease",
              boxSizing: "border-box",
            }}
          />
        </div>

        {/* Add Contact Button */}
        <Link to="/add" style={{ textDecoration: "none", flexShrink: 0 }}>
          <button
            onMouseEnter={() => setAddHover(true)}
            onMouseLeave={() => setAddHover(false)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px 20px",
              borderRadius: "12px",
              background: addHover
                ? "linear-gradient(135deg, #2563eb, #4f46e5)"
                : "linear-gradient(135deg, #3b82f6, #6366f1)",
              color: "#fff",
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "14px",
              boxShadow: addHover
                ? "0 6px 20px rgba(99,102,241,0.45)"
                : "0 3px 12px rgba(99,102,241,0.3)",
              transform: addHover ? "translateY(-1px)" : "translateY(0)",
              transition: "all 0.2s ease",
              whiteSpace: "nowrap",
            }}
          >
            <i className="plus icon" style={{ margin: 0, fontSize: "13px" }}></i>
            Add Contact
          </button>
        </Link>
      </div>

      {/* Section Header */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: "14px",
        paddingBottom: "12px",
        borderBottom: "1px solid #f1f5f9",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "32px", height: "32px",
            borderRadius: "9px",
            background: "#eff6ff",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <i className="users icon" style={{ color: "#3b82f6", fontSize: "13px", margin: 0 }}></i>
          </div>
          <span style={{ fontWeight: 700, fontSize: "16px", color: "#1e293b" }}>
            All Contacts
          </span>
        </div>
        <span style={{
          background: "#f1f5f9",
          color: "#64748b",
          borderRadius: "20px",
          padding: "3px 12px",
          fontSize: "12px",
          fontWeight: 600,
        }}>
          {props.contacts.length} {props.contacts.length === 1 ? "contact" : "contacts"}
        </span>
      </div>

      {/* Contact List */}
      {isEmpty ? (
        <div style={{
          textAlign: "center",
          padding: "60px 20px",
          background: "#ffffff",
          borderRadius: "16px",
          border: "2px dashed #e2e8f0",
        }}>
          <div style={{
            width: "64px", height: "64px",
            borderRadius: "20px",
            background: "#f1f5f9",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 16px",
          }}>
            <i className="users icon" style={{ fontSize: "24px", color: "#94a3b8", margin: 0 }}></i>
          </div>
          <div style={{ fontWeight: 700, fontSize: "17px", color: "#1e293b", marginBottom: "6px" }}>
            {props.searchTerm ? "No contacts found" : "No contacts yet"}
          </div>
          <div style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "20px" }}>
            {props.searchTerm
              ? `No results for "${props.searchTerm}". Try a different name or email.`
              : "Add your first contact to get started."}
          </div>
          {!props.searchTerm && (
            <Link to="/add" style={{ textDecoration: "none" }}>
              <button style={{
                padding: "10px 22px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #3b82f6, #6366f1)",
                color: "#fff",
                border: "none",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: "13px",
                boxShadow: "0 3px 12px rgba(99,102,241,0.3)",
              }}>
                <i className="plus icon" style={{ margin: 0, marginRight: "6px" }}></i>
                Add First Contact
              </button>
            </Link>
          )}
        </div>
      ) : (
        <div>{contactList}</div>
      )}
    </div>
  );
}

export default ContactList;