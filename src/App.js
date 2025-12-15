import logo from './logo.svg';
import './App.css';
import ContactForm from './Components/ContactForm/ContactForm'
import ContactList from './Components/ContactList/ContactList'
import { useState, useEffect } from 'react';
import './styles/style.css'




function App() {
    const [contacts, setContacts] = useState([])

    useEffect(() => {
        console.log("список контактов обновлен", contacts)
    }, [contacts])
 

    const addContact = (contact) => {
        setContacts(prev => [...prev, contact])
    }

    const deleteContact = (id) => {
       setContacts(prev => prev.filter(c => c.id !== id))
   }
   

    return (
    <div className="App">
        <div className="app">
           <h1 className="app-title">Contact Manager</h1>
           <ContactForm addContact={addContact} />
           {contacts.length === 0 ? (
               <p className="app-empty">контактов нет</p>
           ) : (
           <ContactList contacts={contacts} deleteContact={deleteContact} />
           )}
       </div>
    </div>
    );
}
export default App;
