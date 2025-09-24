// src/context/ExpenseContext.jsx
import React, { createContext, useContext, useEffect, useReducer } from "react";

const STORAGE_KEY = "expense.tracker.v1";

// Actions
const ADD = "ADD";
const UPDATE = "UPDATE";
const REMOVE = "REMOVE";
const SET = "SET";
const CLEAR = "CLEAR";
const SET_ERROR = "SET_ERROR";

// reducer
function reducer(state, action) {
  switch (action.type) {
    case SET:
      return { ...state, expenses: action.payload || [], error: null };
    case ADD:
      return { ...state, expenses: [action.payload, ...state.expenses] };
    case UPDATE:
      return {
        ...state,
        expenses: state.expenses.map((e) => (e.id === action.payload.id ? { ...e, ...action.payload.changes } : e))
      };
    case REMOVE:
      return { ...state, expenses: state.expenses.filter((e) => e.id !== action.payload) };
    case CLEAR:
      return { ...state, expenses: [] };
    case SET_ERROR:
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

const ExpenseContext = createContext();

export function ExpenseProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { expenses: [], error: null });

  // load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) dispatch({ type: SET, payload: parsed });
      }
    } catch (err) {
      // safe fallback
      dispatch({ type: SET_ERROR, payload: "Failed to read saved expenses" });
      console.error("Load error", err);
    }
  }, []);

  // persist on changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.expenses));
    } catch (err) {
      dispatch({ type: SET_ERROR, payload: "Failed to save expenses" });
      console.error("Save error", err);
    }
  }, [state.expenses]);

  // actions
  const addExpense = (expense) => {
    dispatch({ type: ADD, payload: expense });
  };
  const updateExpense = (id, changes) => {
    dispatch({ type: UPDATE, payload: { id, changes } });
  };
  const removeExpense = (id) => {
    dispatch({ type: REMOVE, payload: id });
  };
  const clearAll = () => {
    dispatch({ type: CLEAR });
  };
  const setError = (msg) => dispatch({ type: SET_ERROR, payload: msg });

  return (
    <ExpenseContext.Provider
      value={{
        state,
        addExpense,
        updateExpense,
        removeExpense,
        clearAll,
        setError
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error("useExpenses must be used within ExpenseProvider");
  return ctx;
}
