import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddContact = ({ addFunc }) => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(false);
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

  return (
    <div className="ui container" style={{ marginTop: "50px", maxWidth: "600px" }}>
      
      <div className="ui raised very padded segment">
        
        {/* Header */}
        <h2 className="ui center aligned icon header">
          <i className="circular blue user plus icon"></i>
          Add New Contact
          <div className="sub header">
            Enter contact details below
          </div>
        </h2>

        {/* Form */}
        <form className="ui form" onSubmit={add}>

          <div className="field">
            <label>Name</label>
            <div className="ui left icon input">
              <i className="user icon"></i>
              <input
                type="text"
                placeholder="Enter full name"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="field">
            <label>Email</label>
            <div className="ui left icon input">
              <i className="envelope icon"></i>
              <input
                type="email"
                placeholder="Enter email address"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Buttons */}
          <div style={{ marginTop: "20px" }}>

            <button
              className={`ui fluid large blue button ${loading ? "loading" : ""}`}
              type="submit"
            >
              <i className="plus icon"></i>
              Add Contact
            </button>

            <button
              type="button"
              className="ui fluid basic button"
              style={{ marginTop: "10px" }}
              onClick={() => navigate("/")}
            >
              <i className="arrow left icon"></i>
              Back
            </button>

          </div>

        </form>
      </div>
    </div>
  );
};

export default AddContact;