import ContactItem from "../ContactItem/ContactItem"

function ContactList(props) {
    return (
        <div className="contact-list">
            {props.contacts.map(contact => (
                <ContactItem
                key = {contact.id}
                contact = {contact}
                deleteContact = {props.deleteContact}
                />
            ))}
        </div>
    )
}

export default ContactList