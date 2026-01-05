import React from 'react';
import ContactCard from './ContactCard';
import './ContactList.css';

const ContactList = ({ contacts, onEdit, onDelete, loading }) => {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading contacts...</p>
      </div>
    );
  }

  if (contacts.length === 0) {
    return (
      <div className="empty-state">
        <p>No contacts found. Add your first contact!</p>
      </div>
    );
  }

  return (
    <div className="contact-list">
      <h2>Your Contacts ({contacts.length})</h2>
      <div className="contacts-grid">
        {contacts.map((contact) => (
          <ContactCard
            key={contact.id}
            contact={contact}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default ContactList;

