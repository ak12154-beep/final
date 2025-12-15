import { useState } from "react"


function ContactForm(props) {
    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        props.addContact({
            id: Date.now(),
            name,
            phone,
            email
        })
        setName('')
        setPhone('')
        setEmail('')
    }

    return(
        <form className="contact-form" onSubmit={handleSubmit}>
            <input type="text"
                placeholder="Enter the name"
                value={name}
                onChange={(e)=>setName(e.target.value)}
                className="contact-field"
            />
            <input type="text"
                placeholder="Enter the phone"
                value={phone}
                onChange={(e)=>setPhone(e.target.value)}
                className="contact-field"
            />
            <input type="text"
                placeholder="Enter the email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                className="contact-field"
            />
            <button className="contact-add-btn">Add contact</button>
        </form>
    )
}
export default ContactForm


