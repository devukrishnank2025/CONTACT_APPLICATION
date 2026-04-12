import React, { useEffect, useState } from "react";
import Header from "./Header";
import AddContact from "./AddContact";
import ContactList from "./ContactList";
import { v4 as uuidv4 } from "uuid";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ContactDetails from "./ContactDetails";
import api from '../api/contact';
import EditContact from "./EditContact";


const myContactList = "allcontact";

function App() {
  
  const [contact, setContact] = useState([]);
  const [search,setSearch] = useState("");
  const [searchResult,setSearchResult]=useState([]);

  const searchSet =(term)=>{
    setSearch(term)
    if(search!==""){
      const newSearch = contact.filter((contac)=>{
        return Object.values(contac).join("").toLowerCase().includes(search.toLowerCase())
      })
      setSearchResult(newSearch);
    }else{
      setSearchResult(contact);
    }

  }
  
  
  const retriveContact = async()=>{
    const response =await api.get('/contacts')
    return response.data;
  }


  const addFunc = async(contactState) => {

    try {
       const request ={
      id:uuidv4(),
      ...contactState
    }
    const response = await api.post("/contacts",request);
    setContact([...contact, response.data]);
      
    } catch (error) {
      console.log('here is the error occuring');
    }
  }


  const removeContactParent = async(id) => {
    await api.delete(`/contacts/${id}`)
    const newContact = contact.filter((con) => {
      return con.id !== id;
    })
    setContact(newContact)
  }

const updateContact = async (updatedContact) => {
  try {
    const response = await api.put(
      `/contacts/${updatedContact.id}`,
      updatedContact
    );

    setContact((prevContacts) =>
      prevContacts.map((contac) =>
        contac.id === updatedContact.id ? response.data : contac
      )
    );

  } catch (error) {
    console.log("Update error:", error);
  }
};
 

  useEffect(() => {
    // const retrive = JSON.parse(localStorage.getItem(myContactList));
    // if (retrive) setContact(retrive);


    const getData= async()=>{
      const allContactData=await retriveContact();
      if(allContactData) setContact(allContactData);
    }
    getData();
  }, []);
  useEffect(() => { localStorage.setItem(myContactList, JSON.stringify(contact)) }, [contact])


  return (
    <div className="ui container" style={{ marginTop: "30px" }}>
      <Header />   
      <BrowserRouter>
        <Routes>
          <Route path="/add"  element={<AddContact addFunc={addFunc} />} />
          <Route path="/"  element={<ContactList searchTerm={search} searchSet={searchSet} removeContactParent={removeContactParent} contacts={search <1 ? contact:searchResult} />} />
          <Route path="/contact/:id"  element={<ContactDetails  contacts={contact} />} />
          <Route path="/edit/:id"  element={<EditContact updateContact={updateContact}  contacts={contact} />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
export default App;
