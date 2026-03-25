import { getConditionRank } from '../constants/productCondition';

export function sortProducts(products, sortOption) {
  return [...products].sort((firstProduct, secondProduct) => {
    switch (sortOption) {
      case 'price-asc':
        return firstProduct.price - secondProduct.price;

      case 'price-desc':
        return secondProduct.price - firstProduct.price;

      case 'year-desc':
        return secondProduct.year - firstProduct.year;

      case 'year-asc':
        return firstProduct.year - secondProduct.year;

      case 'title-asc':
        return firstProduct.title.localeCompare(secondProduct.title);

      case 'title-desc':
        return secondProduct.title.localeCompare(firstProduct.title);

      case 'condition-asc':
        return getConditionRank(firstProduct.condition) - getConditionRank(secondProduct.condition);

      case 'condition-desc':
        return getConditionRank(secondProduct.condition) - getConditionRank(firstProduct.condition);

      default:
        return 0;
    }
  });
}