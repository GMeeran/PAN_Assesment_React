
import React, { useState } from 'react';
import './App.css';

// Where the backend lives. Update this if API moves.
const API_BASE_URL = 'http://localhost:8083/api';

function App() {
  // Form state for creating a card
  const [cardholderName, setCardholderName] = useState('');
  const [pan, setPan] = useState('');
  // Search state + results
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  // Simple UX states
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Create a card by POSTing to the API.
  // We show optimistic UI state and clean up after.
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(`${API_BASE_URL}/cards`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          cardholderName, 
          pan,
        }),
      });

      if (response.ok) {
        // Keep feedback gentle and reset the form.
        setMessage('Card created successfully!');
        setCardholderName('');
        setPan('');
      } else {
        const error = await response.text();
        setMessage(`Error: ${error}`);
      }
    } catch (error) {
      setMessage(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Search by full PAN or the last 4 digits.
  // We do a tiny bit of input hinting to choose the endpoint.
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setLoading(true);
    setMessage('');

    try {
      let searchUrl;
      // If it's exactly 4 digits, assume "last 4" search.
      if (searchTerm.length === 4 && /^\d{4}$/.test(searchTerm)) {
        searchUrl = `${API_BASE_URL}/cards/search?last4=${searchTerm}`;
      } else {
        // Otherwise, hand it to the backend as a full PAN.
        searchUrl = `${API_BASE_URL}/cards/search?pan=${searchTerm}`;
      }

      const response = await fetch(searchUrl);

      if (response.ok) {
        const results = await response.json();
        setSearchResults(results);
        setMessage(results.length === 0 ? 'No cards found.' : '');
      } else {
        setMessage('Error searching for cards.');
        setSearchResults([]);
      }
    } catch (error) {
      setMessage(`Error: ${error.message}`);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Secure Card Management</h1>

        <div className="form-section">
          {/* Create a new card */}
          <h2>Add New Card</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="cardholderName">Cardholder Name:</label>
              <input
                type="text"
                id="cardholderName"
                value={cardholderName}
                onChange={(e) => setCardholderName(e.target.value)}
                required
                placeholder="Enter cardholder name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="pan">Card Number (PAN):</label>
              <input
                type="text"
                id="pan"
                value={pan}
                // Strip out anything that's not a digit as you type,
                // so the API receives clean input.
                onChange={(e) => setPan(e.target.value.replace(/\D/g, ''))}
                required
                placeholder="Enter card number"
                maxLength="19"
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create Card'}
            </button>
          </form>
        </div>

        <div className="form-section">
          {/* Search for existing cards */}
          <h2>Search Cards</h2>
          <form onSubmit={handleSearch}>
            <div className="form-group">
              <label htmlFor="search">Search by full PAN or last 4 digits:</label>
              <input
                type="text"
                id="search"
                value={searchTerm}
                // Same digit-only input here for consistency.
                onChange={(e) => setSearchTerm(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter full card number or last 4 digits"
                maxLength="19"
              />
            </div>

            <button type="submit" disabled={loading || !searchTerm.trim()}>
              {loading ? 'Searching...' : 'Search'}
            </button>
          </form>
        </div>

        {message && (
          <div className={`message ${message.startsWith('Error') ? 'error' : 'success'}`}>
            {/* Inline feedback */}
            {message}
          </div>
        )}

        {searchResults.length > 0 && (
          <div className="results-section">
            <h2>Search Results</h2>
            <div className="results-grid">
              {searchResults.map((card) => (
                <div key={card.id} className="card-result">
                  <div className="card-info">
                    <strong>Cardholder:</strong> {card.cardholderName}
                  </div>
                  <div className="card-info">
                    {/* The backend returns a masked PAN for safety */}
                    <strong>Card Number:</strong> {card.maskedPan}
                  </div>
                  <div className="card-info">
                    <strong>Created:</strong> {new Date(card.createdAt).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
