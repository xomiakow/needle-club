import React from 'react';

function SortSelect({ value, onChange }) {
  return (
    <section className="sort" aria-label="Сортировка каталога">
      <label className="sort__label" htmlFor="sort-select">
        Сортировка
      </label>

      <select
        id="sort-select"
        className="sort__select"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="default">По умолчанию</option>
        <option value="price-asc">Цена ↑</option>
        <option value="price-desc">Цена ↓</option>
        <option value="year-asc">Год ↑</option>
        <option value="year-desc">Год ↓</option>
        <option value="title-asc">Название (A-Z)</option>
        <option value="title-desc">Название (Z-A)</option>
        <option value="condition-asc">Состояние ↑</option>
        <option value="condition-desc">Состояние ↓</option>
      </select>
    </section>
  );
}

export default SortSelect;