// src/components/ProductCard.jsx
import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p><strong>Categoría:</strong> {product.category}</p>
      <p className="price"><strong>Precio:</strong> ${product.price}</p>
      <p className="rating"><strong>Valoración:</strong>  {product.rating.rate} ({product.rating.count} opiniones)</p>
    </div>
  );
};

export default ProductCard;
