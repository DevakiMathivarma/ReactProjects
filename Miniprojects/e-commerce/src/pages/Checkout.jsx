import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../store/cartSlice";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const items = useSelector((s) => s.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", address: "", card: "" });
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(false);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Name required";
    if (!form.email.includes("@")) e.email = "Valid email required";
    if (!form.address.trim()) e.address = "Address required";
    if (form.card.replace(/\s/g, "").length < 12) e.card = "Enter card number";
    return e;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors(null);
    setLoading(true);

    // Fake submit
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    dispatch(clearCart());
    navigate("/", { state: { checkoutSuccess: true } });
  }

  if (!items || items.length === 0) {
    return <div className="container center">No items to checkout. <a href="/">Shop</a></div>;
  }

  return (
    <div className="container">
      <h2 className="page-title">Checkout</h2>

      <form className="card" onSubmit={handleSubmit} noValidate>
        <div className="row">
          <label>Name</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={!!errors?.name} />
          {errors?.name && <div className="form-error">{errors.name}</div>}
        </div>

        <div className="row">
          <label>Email</label>
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={!!errors?.email} />
          {errors?.email && <div className="form-error">{errors.email}</div>}
        </div>

        <div className="row">
          <label>Address</label>
          <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} aria-invalid={!!errors?.address} />
          {errors?.address && <div className="form-error">{errors.address}</div>}
        </div>

        <div className="row">
          <label>Card</label>
          <input value={form.card} onChange={(e) => setForm({ ...form, card: e.target.value })} aria-invalid={!!errors?.card} placeholder="1111 2222 3333 4444" />
          {errors?.card && <div className="form-error">{errors.card}</div>}
        </div>

        <div className="card mt">
          <div className="muted">Order total: <strong>${items.reduce((s,it)=>s+it.price*it.qty,0).toFixed(2)}</strong></div>
        </div>

        <div style={{ marginTop: 12, display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button type="button" className="btn ghost" onClick={() => navigate(-1)}>Back</button>
          <button type="submit" className="btn primary" disabled={loading}>{loading ? "Processing…" : "Place order"}</button>
        </div>
      </form>
    </div>
  );
}
