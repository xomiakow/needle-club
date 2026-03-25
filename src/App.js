import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductList from './components/ProductList';
import SearchBar from './components/SearchBar';
import Filters from './components/Filters';
import { filterProducts } from './utils/filterProducts';
import { fetchProducts } from './store/slices/productsSlice';
import SortSelect from './components/SortSelect';
import { sortProducts } from './utils/sortProducts';
import {
  selectGenres,
  selectFormats,
  selectProducts,
  selectProductsError,
  selectProductsLoading,
} from './store/selectors';

function App() {
  const dispatch = useDispatch();

  const products = useSelector(selectProducts);
  const isLoading = useSelector(selectProductsLoading);
  const error = useSelector(selectProductsError);
  const genres = useSelector(selectGenres);
  const formats = useSelector(selectFormats);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [selectedFormat, setSelectedFormat] = useState('all');
  const [sortOption, setSortOption] = useState('default');

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const filteredProducts = filterProducts(products, {
    searchQuery,
    selectedGenre,
    selectedFormat,
  });

  const visibleProducts = sortProducts(filteredProducts, sortOption);

  const handleResetFilters = () => {
  setSearchQuery('');
  setSelectedGenre('all');
  setSelectedFormat('all');
  setSortOption('default');
  };

  const isFiltersActive =
    searchQuery ||
    selectedGenre !== 'all' ||
    selectedFormat !== 'all' ||
    sortOption !== 'default';

  return (
    <main>
      <section className="hero">
        <div className="hero__logo">
          <img
            src="/images/logo.png"
            alt="Логотип Needle Club"
            className="hero__logo-image"
          />
        </div>

        <div className="hero__content">
          <h1 className="hero__title">Needle Club</h1>
          <p className="hero__subtitle">
            Клуб ценителей винила
          </p>
        </div>
      </section>

      <div className="page-layout">

        <aside className="sidebar">
          <SearchBar value={searchQuery} onChange={handleSearchChange} />

          <Filters
            genres={genres}
            selectedGenre={selectedGenre}
            onGenreChange={setSelectedGenre}
            formats={formats}
            selectedFormat={selectedFormat}
            onFormatChange={setSelectedFormat}
          />
          
          <SortSelect value={sortOption} onChange={setSortOption} />

          <button
            type="button"
            className="reset-button"
            onClick={handleResetFilters}
            disabled={!isFiltersActive}
          >
            Сбросить фильтры
          </button>
        </aside>

        <section className="catalog-section">
          <h2>Каталог</h2>

          {isLoading && <p>Загрузка товаров...</p>}
          {error && <p>{error}</p>}

          {!isLoading && !error && (
            <>
              <p className="results-count">
                Найдено товаров: {visibleProducts.length}
              </p>

              {visibleProducts.length > 0 ? (
                <ProductList products={visibleProducts} />
              ) : (
                <div className="empty-state">
                  <p className="empty-state__title">
                    Ничего не найдено
                  </p>
                  <p className="empty-state__text">
                    Попробуйте изменить параметры поиска или фильтры
                  </p>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}

export default App;