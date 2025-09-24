import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Header() {
  const count = useSelector((s) => s.cart.items.reduce((sum, it) => sum + it.qty, 0));
  const navigate = useNavigate();

  return (
    <header className="header-bar">
      <div className="container nav">
        <div className="brand" onClick={() => navigate("/")}>Shoporama</div>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/cart" className="cart-link">Cart <span className="cart-badge">{count}</span></Link>
        </nav>
      </div>
    </header>
  );
}
