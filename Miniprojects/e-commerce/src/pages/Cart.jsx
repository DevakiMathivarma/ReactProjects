import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateQty, removeFromCart, clearCart } from "../store/cartSlice";
import { Link, useNavigate } from "react-router-dom";

function calcTotal(items) {
  return items.reduce((s, it) => s + it.price * it.qty, 0);
}

export default function Cart() {
  const items = useSelector((s) => s.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!items || items.length === 0) {
    return <div className="container center">Your cart is empty. <Link to="/">Shop now</Link></div>;
  }

  return (
    <div className="container cart-page">
      <h2 className="page-title">Your cart</h2>

      <ul className="cart-list">
        {items.map((it) => (
          <li key={it.productId} className="cart-item">
            <img src={it.image} alt={it.title} className="cart-thumb" />
            <div className="cart-body">
              <div className="cart-title">{it.title}</div>
              <div className="muted">${it.price.toFixed(2)}</div>
            </div>
            <div className="cart-controls">
              <input type="number" className="qty" value={it.qty} min={1} max={99} onChange={(e) => dispatch(updateQty({ productId: it.productId, qty: Number(e.target.value) || 1 }))} />
              <button className="icon-btn danger" onClick={() => dispatch(removeFromCart(it.productId))}>Remove</button>
            </div>
          </li>
        ))}
      </ul>

      <div className="cart-summary">
        <div>Total: <strong>${calcTotal(items).toFixed(2)}</strong></div>
        <div className="cart-actions">
          <button className="btn ghost" onClick={() => { if (confirm("Clear cart?")) dispatch(clearCart()); }}>Clear</button>
          <button className="btn primary" onClick={() => navigate("/checkout")}>Checkout</button>
        </div>
      </div>
    </div>
  );
}
