// src/components/ExpenseForm.jsx
import React, { useState, useRef } from "react";
import { useExpenses } from "../context/ExpenseContext";

// tiny id generator (browser friendly)
function generateId() {
  try {
    if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  } catch (e) {}
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export default function ExpenseForm() {
  const { addExpense, state, setError } = useExpenses();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");
  const [localError, setLocalError] = useState(null);
  const submitRef = useRef(null);

  function validate() {
    if (!title.trim()) return "Title required";
    const n = parseFloat(amount);
    if (Number.isNaN(n) || n <= 0) return "Amount must be a positive number";
    return null;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setLocalError(null);
    const v = validate();
    if (v) {
      setLocalError(v);
      return;
    }
    const expense = {
      id: generateId(),
      title: title.trim(),
      amount: Number(parseFloat(amount).toFixed(2)),
      category: category.trim() || "General",
      note: note.trim(),
      createdAt: Date.now()
    };
    try {
      addExpense(expense);
      // reset
      setTitle("");
      setAmount("");
      setCategory("");
      setNote("");
      // brief focus to add another quickly
      submitRef.current?.focus();
    } catch (err) {
      setError("Unable to add expense");
      console.error(err);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form" aria-label="Add expense form">
      <div className="row">
        <div className="field">
          <label htmlFor="title">Title</label>
          <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Grocery" />
        </div>
        <div className="field">
          <label htmlFor="amount">Amount</label>
          <input id="amount" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g., 12.50" inputMode="decimal" />
        </div>
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="category">Category</label>
          <input id="category" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g., Food" />
        </div>
        <div className="field">
          <label htmlFor="note">Note</label>
          <input id="note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="optional note" />
        </div>
      </div>

      {localError && <div className="form-error" role="alert">{localError}</div>}
      {state.error && <div className="form-error" role="alert">{state.error}</div>}

      <div className="form-actions">
        <button type="submit" className="btn primary" ref={submitRef}>Add Expense</button>
        <button type="button" className="btn ghost" onClick={() => { setTitle(""); setAmount(""); setCategory(""); setNote(""); }}>Reset</button>
      </div>
    </form>
  );
}
