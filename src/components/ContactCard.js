import React from 'react'
import image from '../images/contactImage.png'

function ContactCard(props) {

    const id = props.contact.id;


    return (
        <div className="item" style={{ padding: "14px 0" }}>
            <div className="ui small image">
                <img className="ui circular image" src={image} alt="contact" style={{ width: "50px", height: "50px" }} />
            </div>
            <div className="middle aligned content" style={{ paddingLeft: "14px" }}>
                <div className="header" style={{ marginBottom: "4px" }}>
                    <i className="user circle blue icon"></i>
                    {props.contact?.name}
                </div>
                <div className="description">
                    <i className="mail outline icon"></i>
                    {props.contact?.email}
                </div>
            </div>
            <div className="right floated content">
                <button
                    className="ui mini red basic button"
                    onClick={() => {
                        props.removeContact(id)
                    }}
                >
                    <i className="trash alternate icon"></i> Remove
                </button>
            </div>
        </div>
    )
}
export default ContactCard;
