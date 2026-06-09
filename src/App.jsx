import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Trash2 } from 'lucide-react';
import './index.css';

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('expenses', JSON.stringify(expenses));
    } catch (err) {
      console.warn('Failed to save expenses to localStorage:', err);
    }
  }, [expenses]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount || !date) return;

    const newExpense = {
      id: uuidv4(),
      title,
      amount: parseFloat(amount),
      date,
    };

    setExpenses([newExpense, ...expenses]);
    setTitle('');
    setAmount('');
    setDate('');
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

  const totalExpense = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="container">
      <header>
        <h1>Expense Tracker</h1>
      </header>

      <div className="summary">
        <div>
          <h2>Total Expenses</h2>
          <div className="total">${totalExpense.toFixed(2)}</div>
        </div>
      </div>

      <div className="card">
        <h3>Add New Expense</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Description</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Groceries"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="amount">Amount ($)</label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 50.00"
              min="0.01"
              step="0.01"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              type="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn">Add Expense</button>
        </form>
      </div>

      <div className="card">
        <h3>Recent Expenses</h3>
        {expenses.length === 0 ? (
          <div className="empty-state">No expenses found. Add one above!</div>
        ) : (
          <ul className="expense-list">
            {expenses.map((expense) => (
              <li key={expense.id} className="expense-item">
                <div className="expense-info">
                  <span className="expense-title">{expense.title}</span>
                  <span className="expense-date">{new Date(expense.date).toLocaleDateString()}</span>
                </div>
                <div className="expense-amount-container">
                  <span className="expense-amount">${expense.amount.toFixed(2)}</span>
                  <button 
                    onClick={() => deleteExpense(expense.id)}
                    className="btn-icon"
                    aria-label={`Delete ${expense.title}`}
                    title="Delete expense"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
