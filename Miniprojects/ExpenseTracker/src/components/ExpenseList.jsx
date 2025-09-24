// src/components/ExpenseList.jsx
import React from "react";
import { useExpenses } from "../context/ExpenseContext";
import ExpenseItem from "./ExpenseItem";

export default function ExpenseList() {
  const { state, clearAll } = useExpenses();
  const expenses = state.expenses;

  return (
    <div>
      {expenses.length === 0 ? (
        <div className="empty">No expenses yet — add one to get started.</div>
      ) : (
        <ul className="expense-list" aria-live="polite">
          {expenses.map((e) => (
            <ExpenseItem key={e.id} expense={e} />
          ))}
        </ul>
      )}

      <div className="list-actions">
        <button className="btn danger" onClick={() => { if (confirm("Clear all expenses?")) clearAll(); }}>
          Clear all
        </button>
      </div>
    </div>
  );
}
