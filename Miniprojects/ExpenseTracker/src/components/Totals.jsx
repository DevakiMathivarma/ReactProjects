// src/components/Totals.jsx
import React, { useMemo } from "react";
import { useExpenses } from "../context/ExpenseContext";

export default function Totals() {
  const { state } = useExpenses();
  const totals = useMemo(() => {
    const total = state.expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
    const count = state.expenses.length;
    return { total, count };
  }, [state.expenses]);

  return (
    <div className="totals">
      <div className="totals-row">
        <div className="totals-label">Total expenses</div>
        <div className="totals-value">{totals.total.toLocaleString(undefined, { style: "currency", currency: "USD" })}</div>
      </div>
      <div className="totals-row muted">
        <div>{totals.count} {totals.count === 1 ? "entry" : "entries"}</div>
      </div>
    </div>
  );
}
