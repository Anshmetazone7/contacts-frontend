import React from 'react';
import './ContactCard.css';

const ContactCard = ({ contact, onEdit, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${contact.name}?`)) {
      onDelete(contact.id);
    }
  };

  return (
    <div className="contact-card">
      <div className="contact-header">
        <div className="contact-avatar">
          {contact.name.charAt(0).toUpperCase()}
        </div>
        <div className="contact-info">
          <h3>{contact.name}</h3>
          <p className="contact-email">{contact.email}</p>
        </div>
      </div>
      
      <div className="contact-details">
        <div className="contact-phone">
          <span className="icon">📞</span>
          {contact.phone}
        </div>
        {contact.created_at && (
          <div className="contact-date">
            Added: {new Date(contact.created_at).toLocaleDateString()}
          </div>
        )}
      </div>

      <div className="contact-actions">
        <button className="btn-edit" onClick={() => onEdit(contact)}>
          ✏️ Edit
        </button>
        <button className="btn-delete" onClick={handleDelete}>
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};

export default ContactCard;

