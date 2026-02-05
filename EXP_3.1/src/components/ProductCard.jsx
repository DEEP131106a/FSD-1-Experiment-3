import React from 'react';
import './ProductCard.css';

const ProductCard = ({ image, title, price, inStock }) => {
  return (
    <div className="product-card">
      <div className="image-container">
        <img src={image} alt={title} />
      </div>
      <div className="card-content">
        <h3 className="product-title">{title}</h3>
        <p className="product-price">${price}</p>
        <span className={`stock-status ${inStock ? 'in-stock' : 'out-of-stock'}`}>
          {inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>
    </div>
  );
};

export default ProductCard;
