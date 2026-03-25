import React from 'react';

function SearchBar({ value, onChange }) {
  return (
    <section className="search-section" aria-label="Поиск по каталогу">
      <label className="search-label" htmlFor="search-input">
        Поиск
      </label>

      <input
        id="search-input"
        className="search-input"
        type="text"
        placeholder="Название или автор"
        value={value}
        onChange={onChange}
      />
    </section>
  );
}

export default SearchBar;