import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart({
      productId: product.id,
      title: product.title,
      price: product.price,
      qty: 1,
      image: product.image
    }));
  };

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="thumb-link">
        <img src={product.image} alt={product.title} className="product-image" />
      </Link>

      <div className="product-info">
        <Link to={`/product/${product.id}`} className="product-title">{product.title}</Link>
        <div className="product-price">${product.price.toFixed(2)}</div>
      </div>

      <div className="product-actions">
        <button className="btn primary" onClick={handleAdd}>Add to cart</button>
      </div>
    </article>
  );
}
