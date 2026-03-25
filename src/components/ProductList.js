import React from 'react';
import ProductCard from './ProductCard';

function ProductList({ products }) {
  return (
    <ul className="products-list">
      {products.map((product) => (
        <li className="products-list__item" key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}

export default ProductList;