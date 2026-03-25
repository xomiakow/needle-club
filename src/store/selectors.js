export const selectProducts = (state) => state.products.items;

export const selectProductsLoading = (state) => state.products.isLoading;

export const selectProductsError = (state) => state.products.error;

export const selectGenres = (state) => {
  const products = state.products.items;

  return ['all', ...new Set(products.map((product) => product.genre))];
};

export const selectFormats = (state) => {
  const products = state.products.items;

  return ['all', ...new Set(products.map((product) => product.format))];
};