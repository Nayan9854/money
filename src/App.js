import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [name, setName] = useState('');
  const [datetime, setDatetime] = useState('');
  const [description, setDescription] = useState('');
  const [transactions, setTransactions] = useState([]);

  const apiBase = 'http://localhost:5000'; // Backend base URL

  // Fetch transactions from backend
  useEffect(() => {
    fetch(`${apiBase}/api/transactions`)
      .then((res) => res.json())
      .then((data) => setTransactions(data))
      .catch((err) => console.error('Fetch error:', err));
  }, []);

  // Submit new transaction
  const handleSubmit = (e) => {
    e.preventDefault();

    const amount = parseFloat(name); // Extract amount (+500, -300)
    const title = name.replace(/[^a-zA-Z ]/g, '').trim(); // Extract title

    const newTransaction = {
      title,
      amount,
      datetime,
      description,
    };

    fetch(`${apiBase}/api/transactions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newTransaction),
    })
      .then((res) => res.json())
      .then((savedTx) => {
        setTransactions([...transactions, savedTx]);
        setName('');
        setDatetime('');
        setDescription('');
      })
      .catch((err) => console.error('POST error:', err));
  };

  // 🗑️ Delete transaction by ID
  const handleDelete = (id) => {
    fetch(`${apiBase}/api/transactions/${id}`, {
      method: 'DELETE',
    })
      .then((res) => {
        if (res.ok) {
          setTransactions(transactions.filter((tx) => tx._id !== id));
        } else {
          console.error('Failed to delete transaction');
        }
      })
      .catch((err) => console.error('Delete error:', err));
  };

  return (
    <main>
      <h1>
        ₹{transactions.reduce((acc, tx) => acc + tx.amount, 0).toFixed(2)}
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="basic">
          <input
            type="text"
            placeholder="+200 New Samsung TV"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="datetime-local"
            value={datetime}
            onChange={(e) => setDatetime(e.target.value)}
            required
          />
        </div>
        <div className="description">
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <button type="submit">Add new Transaction</button>
      </form>

      <div className="transactions">
        {transactions.map((tx) => (
          <div className="transaction" key={tx._id}>
            <div className="left">
              <div className="name">{tx.title}</div>
              <div className="description">{tx.description}</div>
            </div>
            <div className="right">
              <div className={`price ${tx.amount < 0 ? 'red' : ''}`}>
                {tx.amount < 0 ? '-' : '+'}₹{Math.abs(tx.amount)}
              </div>
              <div className="datetime">{tx.datetime}</div>
              {/* 🗑️ Delete Button */}
              <button
                onClick={() => handleDelete(tx._id)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'white',
                  cursor: 'pointer',
                  marginLeft: '10px',
                  fontSize: '18px',
                }}
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export default App;
