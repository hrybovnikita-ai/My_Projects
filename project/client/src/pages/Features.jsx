import React, { useState, useEffect } from 'react';

function Features() {
  const [features, setFeatures] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formError, setFormError] = useState('');

  const [newTitle, setNewTitle] = useState('');
  const [newIcon, setNewIcon] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const fetchFeatures = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/features');
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setFeatures(data);
      setError(null);
    } catch (err) {
      setError('Server connection failed');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFeatures();
  }, []);

  const handleAddFeature = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!newIcon || !newTitle || !newDesc) {
      setFormError('Please fill in all fields!');
      return;
    }

    const featureData = { icon: newIcon, title: newTitle, desc: newDesc };

    try {
      const response = await fetch('http://localhost:5000/api/features', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(featureData),
      });

      if (response.ok) {
        setNewTitle('');
        setNewIcon('');
        setNewDesc('');
        fetchFeatures();
      }
    } catch (err) {
      setFormError('Failed to add card to server');
    }
  };

  return (
    <div className="content-container fade-in">
      <section className="content-section">
        <h3>Add New Feature</h3>
        
        {formError && <div className="error-message">{formError}</div>}

        <form onSubmit={handleAddFeature} className="login-form" style={{ marginBottom: '40px', maxWidth: '500px' }}>
          <input 
            type="text" 
            placeholder="Icon (e.g. 🔥)" 
            value={newIcon} 
            onChange={(e) => {setNewIcon(e.target.value); setFormError('');}} 
            className="form-input" 
          />
          <input 
            type="text" 
            placeholder="Title" 
            value={newTitle} 
            onChange={(e) => {setNewTitle(e.target.value); setFormError('');}} 
            className="form-input" 
          />
          <input 
            type="text" 
            placeholder="Description" 
            value={newDesc} 
            onChange={(e) => {setNewDesc(e.target.value); setFormError('');}} 
            className="form-input" 
          />
          <button type="submit" className="btn-primary">Add Card</button>
        </form>

        <h3>Core Features</h3>
        {error && <div className="error-message">{error}</div>}
        
        {isLoading ? <p>Loading...</p> : (
          <div className="features-grid">
            {features.map((f) => (
              <div key={f.id} className="feature-box">
                <div className="feature-icon">{f.icon}</div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Features;