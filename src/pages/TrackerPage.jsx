import React from 'react'
import { useState } from 'react';

function TrackerPage() {

      const [expenses, setExpenses] = useState([]); // list of expenses
      const [name, setName] = useState(''); // expense name
      const [amount, setAmount] = useState(''); // expense amount

  // Add expense
  const addExpense = () => {
    if (name.trim() === '' || amount === '' || isNaN(amount)) {
      alert('Please enter valid name and amount');
      return;
    }

    const newExpense = {
      id: Date.now(),
      name,
      amount: parseFloat(amount)
    };

    setExpenses([...expenses, newExpense]);
    setName('');
    setAmount('');
  };

  // Delete expense
  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  // Calculate total
  const totalExpense = expenses.reduce((total, exp) => total + exp.amount, 0);

  return (
    <div className="container my-5 text-center">
      <h2 className="mb-4"> Expense Tracker</h2>

      <div className="d-flex justify-content-center gap-2 mb-3">
        <input type="text" placeholder="Expense Name" className="form-control w-25" value={name} onChange={(e) => setName(e.target.value)}/>
        <input type="number" placeholder="Amount" className="form-control w-25" value={amount}onChange={(e) => setAmount(e.target.value)}/>
        <button className="btn btn-danger" onClick={addExpense}> Add </button>
      </div>

      <h4>Total Expense: Rs.{totalExpense.toFixed(2)}</h4>

      <ul className="list-group w-50 mx-auto mt-4">{expenses.map((exp) => (
          <li
            key={exp.id}className="list-group-item d-flex justify-content-between align-items-center">
            <span>{exp.name} - Rs.{exp.amount.toFixed(2)} </span>
            <button className="btn btn-danger btn-sm" onClick={() => deleteExpense(exp.id)}> Delete </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TrackerPage