import React from 'react';

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img
        className="product-card__image"
        src={product.image}
        alt={`Обложка альбома ${product.title} — ${product.artist}`}
      />

      <div className="product-card__content">
        <h3 className="product-card__title">{product.title}</h3>
        <p className="product-card__artist">{product.artist}</p>
        <p className="product-card__meta">Жанр: {product.genre}</p>
        <p className="product-card__meta">Формат: {product.format}</p>
        <p className="product-card__meta">Год: {product.year}</p>
        <p className="product-card__meta">Состояние: {product.condition}</p>
        <p className="product-card__price">{product.price} ₽</p>
      </div>
    </article>
  );
}

export default ProductCard;