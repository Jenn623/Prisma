import React from 'react';
import Prism from '../Prism';
import SearchComponent from '../Components/SearchComponent';
import '../App.css';

function SearchPage() {
  return (
    <div className="app-wrapper">
      <div className="prism-container">
        <Prism
          animationType="hover"
          timeScale={0.5}
          height={3.5}
          baseWidth={5.5}
          scale={3.6}
        />
      </div>

      <div className="search-container-wrapper">
        <SearchComponent />
      </div>
    </div>
  );
}

export default SearchPage;