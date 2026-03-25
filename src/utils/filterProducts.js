export function filterProducts(products, filters) {
  const {
    searchQuery,
    selectedGenre,
    selectedFormat,
  } = filters;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  return products.filter((product) => {
    const matchesSearch = `${product.title} ${product.artist}`
      .toLowerCase()
      .includes(normalizedQuery);

    const matchesGenre =
      selectedGenre === 'all' || product.genre === selectedGenre;

    const matchesFormat =
      selectedFormat === 'all' || product.format === selectedFormat;

    return matchesSearch && matchesGenre && matchesFormat;
  });
}