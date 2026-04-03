import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

interface Contact {
  _id: string;
  name: string;
  phone: string;
  relationship: string;
  alertEnabled: boolean;
}

export default function Contacts() {
  const { apiFetch } = useAuth();
  const { t } = useLanguage();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', phone: '', relationship: '', alertEnabled: true });

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const data = await apiFetch('/contacts');
      setContacts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiFetch('/contacts', {
        method: 'POST',
        body: JSON.stringify(newContact)
      });
      setNewContact({ name: '', phone: '', relationship: '', alertEnabled: true });
      setShowForm(false);
      fetchContacts();
    } catch (err) {
      alert('Failed to add contact');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await apiFetch(`/contacts/${id}`, { method: 'DELETE' });
      fetchContacts();
    } catch (err) {
      alert('Failed to delete');
    }
  };

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;

  return (
    <div className="page contacts-page">
      <div className="page-header">
        <h2 className="page-title">{t('trustedContacts')}</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? t('cancel') : t('addContact')}
        </button>
      </div>

      {showForm && (
        <div className="card contact-form">
          <form onSubmit={handleAdd}>
            <div className="form-group">
              <label>{t('name')}</label>
              <input 
                type="text" required value={newContact.name} 
                onChange={e => setNewContact({...newContact, name: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>{t('phone')}</label>
              <input 
                type="tel" required value={newContact.phone} 
                onChange={e => setNewContact({...newContact, phone: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>{t('relationship')}</label>
              <input 
                type="text" required value={newContact.relationship} 
                onChange={e => setNewContact({...newContact, relationship: e.target.value})}
              />
            </div>
            <div className="checkbox-group form-group">
              <label>
                <input 
                  type="checkbox" checked={newContact.alertEnabled} 
                  onChange={e => setNewContact({...newContact, alertEnabled: e.target.checked})}
                />
                {t('alertEnabled')}
              </label>
            </div>
            <button type="submit" className="btn btn-primary">{t('save')}</button>
          </form>
        </div>
      )}

      <div className="contacts-list">
        {contacts.length === 0 ? (
          <div className="empty-state">No contacts added yet.</div>
        ) : (
          contacts.map(c => (
            <div key={c._id} className="card contact-card">
              <div className="contact-info">
                <span className="contact-avatar">👤</span>
                <div>
                  <h3>{c.name}</h3>
                  <p>{c.relationship} • {c.phone}</p>
                </div>
              </div>
              <div className="contact-actions">
                {c.alertEnabled && <span className="alert-indicator" title="Alerts Enabled">🔔</span>}
                <button className="btn btn-sm btn-outline btn-danger" onClick={() => handleDelete(c._id)}>
                  {t('delete')}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
