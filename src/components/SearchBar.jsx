import React from 'react';

function SearchBar({ value, onChange }) {
  return (
    <div className="search-box">
      <label className="form-label visually-hidden" htmlFor="search">
        Buscar por nombre o pais
      </label>
      <input className="form-control" id="search" type="search" placeholder="Buscar por nombre o pais" value={value} onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}

export default SearchBar;
