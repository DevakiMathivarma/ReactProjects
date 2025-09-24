import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadProducts } from "../store/productsSlice";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((s) => s.products);

  useEffect(() => {
    if (!list || list.length === 0) dispatch(loadProducts());
  }, [dispatch]);

  return (
    <div className="container page-home">
      <h2 className="page-title">Products</h2>
      {loading && <div className="center">Loading products…</div>}
      {error && <div className="error-block">{error}</div>}

      <div className="grid">
        {list && list.length > 0 ? list.map((p) => <ProductCard key={p.id} product={p} />) : !loading && <div className="center">No products</div>}
      </div>
    </div>
  );
}
