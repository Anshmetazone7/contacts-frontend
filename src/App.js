import React, { useState, useEffect } from 'react';
import './App.css';
import ContactList from './components/ContactList';
import ContactForm from './components/ContactForm';
import {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
} from './services/api';

function App() {
  const [contacts, setContacts] = useState([]);
  const [editingContact, setEditingContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all contacts
  const fetchContacts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getContacts();
      setContacts(data);
    } catch (err) {
      setError('Failed to load contacts. Make sure the backend server is running.');
      console.error('Error fetching contacts:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Handle save (create or update)
  const handleSave = async (contactData) => {
    try {
      if (editingContact) {
        // Update existing contact
        await updateContact(editingContact.id, contactData);
        setEditingContact(null);
      } else {
        // Create new contact
        await createContact(contactData);
      }
      await fetchContacts(); // Refresh list
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to save contact';
      alert(errorMessage);
      console.error('Error saving contact:', err);
    }
  };

  // Handle edit
  const handleEdit = (contact) => {
    setEditingContact(contact);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await deleteContact(id);
      await fetchContacts(); // Refresh list
    } catch (err) {
      alert('Failed to delete contact');
      console.error('Error deleting contact:', err);
    }
  };

  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditingContact(null);
  };

  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <h1>📇 Contacts Manager</h1>
          <p>Manage your contacts easily</p>
        </header>

        {error && (
          <div className="error-banner">
            <p>⚠️ {error}</p>
            <button onClick={fetchContacts}>Retry</button>
          </div>
        )}

        <ContactForm
          contact={editingContact}
          onSave={handleSave}
          onCancel={handleCancelEdit}
        />

        <ContactList
          contacts={contacts}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default App;
