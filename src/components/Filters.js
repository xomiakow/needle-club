import React from 'react';

function Filters({
  genres,
  selectedGenre,
  onGenreChange,
  formats,
  selectedFormat,
  onFormatChange,
}) {
  return (
    <section className="filters" aria-label="Фильтры каталога">
      <div className="filters__group">
        <label className="filters__label" htmlFor="genre-select">
          Жанр
        </label>

        <select
          id="genre-select"
          className="filters__select"
          value={selectedGenre}
          onChange={(event) => onGenreChange(event.target.value)}
        >
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre === 'all' ? 'Все жанры' : genre}
            </option>
          ))}
        </select>
      </div>

      <div className="filters__group">
        <label className="filters__label" htmlFor="format-select">
          Формат
        </label>

        <select
          id="format-select"
          className="filters__select"
          value={selectedFormat}
          onChange={(event) => onFormatChange(event.target.value)}
        >
          {formats.map((format) => (
            <option key={format} value={format}>
              {format === 'all' ? 'Все форматы' : format}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}

export default Filters;