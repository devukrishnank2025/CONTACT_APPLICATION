import React from 'react'
import user from '../images/contactImage.png'
import { Link, useLocation } from 'react-router-dom';

function ContactDetails(props) {
    const location = useLocation();
    const { name, email } = location.state.contact;
  return (
    <div className='main'>
        <div className='ui card centered'>
            <div className='image'>
                <img src={user} alt="userImage" />
            </div>
            <div className='content'>
                <div className='header'>
                    {name}
                </div>
                <div className="description">
                    {email}
                </div>
            </div>
        </div>
        <div className="center-div">
            <Link to="/">Home</Link>
        </div>
    </div>
  )
}

export default ContactDetails
