import React from 'react';
import ContactCard from './ContactCard';
import { Link } from 'react-router-dom';

function ContactList(props) {

    const getSearch =(e)=>{
        props.searchSet(e.target.value);
    }

    const contactList = props.contacts.map((contact) => (
        <ContactCard
            contact={contact}
            removeContact={(id) => {
                props.removeContactParent(id)
            }}
        />
    ));

    return (
        <div style={{ marginTop: "20px" }}>
                <Link to="/add" className="ui mini red basic button">
                    <i className="add alternate icon"></i>Add Contact
                </Link>
            <div className="ui search" style={{marginTop:"20px"}}>
                <div className='ui icon input'>
                    <input type="text" value={props.searchTerm} onChange={getSearch} name="" id="" placeholder='Search' />
                    <i className='search icon'></i>
                </div>
            </div>
            <h3 className="ui blue header">
                <i className="users icon"></i>
                <div className="content">
                    Contact List
                    <div className="sub header">{props.contacts.length} contacts</div>
                </div>
            </h3>
            <div className="ui divided items">

                {contactList}
            </div>
        </div>
    )
}
export default ContactList;
