import React, { useEffect, useState } from "react";
import Header from "./Header";
import AddContact from "./AddContact";
import ContactList from "./ContactList";
import { v4 as uuidv4 } from "uuid";
import { BrowserRouter, Routes, Route } from "react-router-dom";



const myContactList = "allcontact";

function App() {


  const [contact, setContact] = useState([]);

  const addFunc = (contactState) => {


    setContact([...contact, { id: uuidv4(), ...contactState }]);
  }


  const removeContactParent = (id) => {
    const newContact = contact.filter((con) => {
      return con.id !== id;
    })
    setContact(newContact)
  }

  useEffect(() => {
    const retrive = JSON.parse(localStorage.getItem(myContactList));
    if (retrive) setContact(retrive);
  }, []);
  useEffect(() => { localStorage.setItem(myContactList, JSON.stringify(contact)) }, [contact])


  return (
    <div className="ui container" style={{ marginTop: "30px" }}>
      <Header />   
      <BrowserRouter>
        <Routes>
          <Route path="/add" exact element={<AddContact addFunc={addFunc} />} />
          <Route path="/" exact element={<ContactList removeContactParent={removeContactParent} contacts={contact} />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
export default App;
