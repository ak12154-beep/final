
function ContactItem(props) {
    return(
        <div className="contact">
            <div className="contact-items">
                <p className="contact-item-field">{props.contact.name}</p>
                <p className="contact-item-field">{props.contact.phone}</p>
                <p className="contact-item-field">{props.contact.email}</p>
            </div>
            <button className="contact-delete-btn"
                    onClick={()=>props.deleteContact(props.contact.id)}
            >X</button>
        </div>
    )
}

export default ContactItem