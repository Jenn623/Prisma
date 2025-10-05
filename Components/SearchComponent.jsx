import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../SearchComponent.css'; 
import nasaLogo from '../assets/nasaLogo.jpg';
import lupaBusqueda from '../assets/lupaBusqueda.jpg';
import allPublications from '/allPublications.json';

function SearchComponent() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    if (searchTerm.length > 2) {
      const filteredSuggestions = allPublications.filter(pub =>
        pub.título.toLowerCase().includes(searchTerm.toLowerCase())
      ).map(pub => pub.título);
      setSuggestions(filteredSuggestions);
    } else {
      setSuggestions([]);
    }
  }, [searchTerm]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    const results = allPublications.filter(pub =>
      pub.título.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (pub.autor && pub.autor.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (pub.keywords && pub.keywords.some(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase())))
    );
    // PASAMOS EL searchTerm EN EL ESTADO
    navigate('/result', { state: { publications: results, searchTerm: searchTerm } });
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchTerm(suggestion);
    const results = allPublications.filter(pub =>
      pub.título.toLowerCase().includes(suggestion.toLowerCase())
    );
    // PASAMOS EL searchTerm EN EL ESTADO
    navigate('/result', { state: { publications: results, searchTerm: suggestion } });
  };

  return (
    <div className="search-container">
      <div className='title-container'>
        <h1>NASA</h1>
        <h3>Biology Knowledge Engine</h3>
      </div>
      <form onSubmit={handleSearch} className="search-form">
        <img src={nasaLogo} alt="NASA Logo" className='nasa-logo'/>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Busca publicaciones de la NASA..."
          className="search-input"
        />
        <button type="submit" className="search-button">
          <img src={lupaBusqueda} alt="Buscar" className='search-icon'/>
        </button>
      </form>
      {suggestions.length > 0 && (
        <ul className="suggestions-list">
          {suggestions.slice(0, 7).map((s, index) => (
            <li key={index} onClick={() => handleSuggestionClick(s)}>
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchComponent;