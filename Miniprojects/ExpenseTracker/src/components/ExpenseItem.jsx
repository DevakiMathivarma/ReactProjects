// src/components/ExpenseItem.jsx
import React, { useEffect, useRef, useState } from "react";
import { useExpenses } from "../context/ExpenseContext";

// small utility to format currency
function fmt(n) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 2 });
}

export default function ExpenseItem({ expense }) {
  const { updateExpense, removeExpense } = useExpenses();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(expense.title);
  const [amount, setAmount] = useState(String(expense.amount));
  const [category, setCategory] = useState(expense.category || "");
  const [note, setNote] = useState(expense.note || "");
  const [removing, setRemoving] = useState(false);
  const [localError, setLocalError] = useState(null);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  // mark enter animation
  useEffect(() => {
    containerRef.current?.classList.add("enter");
    const t = setTimeout(() => containerRef.current?.classList.remove("enter"), 350);
    return () => clearTimeout(t);
  }, []);

  // remove animation
  function handleRemove() {
    setRemoving(true);
    containerRef.current?.classList.add("exit");
    setTimeout(() => removeExpense(expense.id), 350);
  }

  function toggleEdit() {
    setLocalError(null);
    setEditing(true);
    // autofocus
    setTimeout(() => inputRef.current?.focus(), 40);
  }

  function cancelEdit() {
    setTitle(expense.title);
    setAmount(String(expense.amount));
    setCategory(expense.category || "");
    setNote(expense.note || "");
    setLocalError(null);
    setEditing(false);
  }

  function saveEdit() {
    setLocalError(null);
    const n = Number(parseFloat(amount));
    if (!title.trim()) return setLocalError("Title required");
    if (Number.isNaN(n) || n <= 0) return setLocalError("Amount must be positive");
    updateExpense(expense.id, { title: title.trim(), amount: Number(n.toFixed(2)), category: category.trim() || "General", note: note.trim() });
    setEditing(false);
  }

  // keyboard handlers
  function handleKey(e) {
    if (!editing) {
      if (e.key === "Delete") handleRemove();
      if (e.key === "e" || e.key === "E") toggleEdit();
    } else {
      if (e.key === "Escape") cancelEdit();
      if (e.key === "Enter" && !e.shiftKey) saveEdit();
    }
  }

  return (
    <li ref={containerRef} className={`expense-item ${removing ? "removing" : ""}`} tabIndex={0} onKeyDown={handleKey} aria-label={`Expense ${expense.title}`}>
      <div className="item-left">
        <div className="dot" aria-hidden="true" />
      </div>

      <div className="item-body">
        {!editing ? (
          <>
            <div className="item-row">
              <div className="item-title">{expense.title}</div>
              <div className="item-amount">{fmt(expense.amount)}</div>
            </div>

            <div className="item-meta">
              <span className="muted">{expense.category}</span>
              {expense.note ? <span className="muted"> • {expense.note}</span> : null}
              <span className="muted"> • {new Date(expense.createdAt).toLocaleString()}</span>
            </div>
          </>
        ) : (
          <div className="edit-area">
            <div className="row">
              <input ref={inputRef} value={title} onChange={(e) => setTitle(e.target.value)} />
              <input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="decimal" />
            </div>
            <div className="row">
              <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" />
              <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Note" />
            </div>
            {localError && <div className="form-error">{localError}</div>}
            <div className="edit-actions">
              <button className="btn small primary" onClick={saveEdit}>Save</button>
              <button className="btn small ghost" onClick={cancelEdit}>Cancel</button>
            </div>
          </div>
        )}
      </div>

      <div className="item-actions">
        {!editing ? (
          <>
            <button className="icon-btn" onClick={toggleEdit} title="Edit (E)" aria-label={`Edit ${expense.title}`}>✎</button>
            <button className="icon-btn danger" onClick={handleRemove} title="Delete (Del)" aria-label={`Delete ${expense.title}`}>🗑</button>
          </>
        ) : null}
      </div>
    </li>
  );
}
