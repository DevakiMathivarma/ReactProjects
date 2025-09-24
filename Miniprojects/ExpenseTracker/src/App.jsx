// src/App.jsx
import React from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Totals from "./components/Totals";
import { useExpenses } from "./context/ExpenseContext";

export default function App() {
  const { state } = useExpenses();
  return (
    <div className="page">
      <header className="header">
        <h1 className="logo">Expense Tracker</h1>
        <p className="tagline">Track expenses — add, edit, delete. Persisted locally.</p>
      </header>

      <main className="container" role="main">
        <section className="left">
          <div className="card">
            <h2 className="card-title">Add expense</h2>
            <ExpenseForm />
          </div>

          <div className="card mt">
            <h2 className="card-title">Summary</h2>
            <Totals />
          </div>
        </section>

        <section className="right">
          <div className="card">
            <h2 className="card-title">Expenses ({state.expenses.length})</h2>
            <ExpenseList />
          </div>
        </section>
      </main>

      <footer className="footer">
        <small>Built with ❤️ • Local storage persistence • Error boundaries</small>
      </footer>
    </div>
  );
}
