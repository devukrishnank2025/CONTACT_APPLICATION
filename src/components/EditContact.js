import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const EditContact = (props) => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const navigate = useNavigate();
  const location = useLocation();
const {id,name, email } = location.state.contact;


  useEffect(() => {
    setFormData({ name, email });
  }, [name, email]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const update = (e) => {
    e.preventDefault();
    if (formData.name === "" || formData.email === "") {
      alert("All fields required");
      return;
    }
    props.updateContact({ id, ...formData });
    navigate("/")
  };

  return (
    <div className="ui card fluid" style={{ marginTop: "20px" }}>
      <div className="content">
        <div className="header">
          <i className="user plus icon"></i>Edit Contact
        </div>
      </div>
      <div className="content">
        <form className="ui form" onSubmit={update}>
          <div className="two fields">
            <div className="field">
              <label>Name</label>
              <div className="ui left icon input">
                <i className="user icon"></i>
                <input
                  type="text"
                  placeholder="Enter contact name"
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
                  type="text"
                  placeholder="Enter contact email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
          <button className="ui button blue fluid">
            <i className="plus icon"></i> Edit Contact
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditContact;