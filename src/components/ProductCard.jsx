import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ProductCard.css"; // We'll create this next

const ProductCard = ({
  id,
  name,
  price,
  image,
  variants = [],
  inStock = true,
  onAddToCart,
}) => {
  const [selectedVariant, setSelectedVariant] = useState(
    variants.length ? variants[0] : ""
  );

  return (
    <div className="product-card">
      <Link to={`/product/${id}`} className="product-link">
        <div className="product-image-container">
          <img src={image} alt={name} className="product-image" />
        </div>
      </Link>

      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <p className="product-price">${price}</p>

        {variants.length > 0 && (
          <select
            className="product-variants"
            value={selectedVariant}
            onChange={(e) => setSelectedVariant(e.target.value)}
          >
            {variants.map((v, idx) => (
              <option key={idx} value={v}>
                {v}
              </option>
            ))}
          </select>
        )}

        {inStock ? (
          <button
            className="add-to-cart-btn"
            onClick={() => onAddToCart({ id, name, price, image, variant: selectedVariant })}
          >
            Add to Cart
          </button>
        ) : (
          <span className="out-of-stock">Out of Stock</span>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
