import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loadProduct } from "../store/productsSlice";
import { addToCart } from "../store/cartSlice";

export default function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { current, loading, error } = useSelector((s) => s.products);

  useEffect(() => {
    if (!current || String(current.id) !== String(id)) dispatch(loadProduct(id));
  }, [id, dispatch]);

  const handleAdd = () => {
    if (!current) return;
    dispatch(addToCart({
      productId: current.id,
      title: current.title,
      price: current.price,
      qty: 1,
      image: current.image
    }));
  };

  if (loading || !current) return <div className="center">Loading product…</div>;
  if (error) return <div className="error-block">{error}</div>;

  return (
    <div className="container product-page">
      <div className="product-hero">
        <img src={current.image} alt={current.title} className="product-page-image" />
        <div className="product-meta">
          <h2>{current.title}</h2>
          <div className="product-price-large">${current.price.toFixed(2)}</div>
          <p className="muted">{current.description}</p>
          <div style={{marginTop:12}}>
            <button className="btn primary" onClick={handleAdd}>Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
