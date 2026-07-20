import { useState, useEffect } from 'react';

export function OrderSearch({ pageSize = 20 }) {
  const [query, setQuery] = useState('');
  const [orders, setOrders] = useState([]);
  const [sortBy, setSortBy] = useState('date');

  const token = localStorage.getItem('authToken');

  useEffect(() => {
    fetch(`/api/orders/search?q=${query}&limit=${pageSize}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => response.json())
      .then((data) => setOrders(data));
  }, [query]);

  const sortedOrders = [...orders].sort((a, b) => {
    if (sortBy === 'total') {
      return b.total - a.total;
    }
    return new Date(b.created_at) - new Date(a.created_at);
  });

  return (
    <div className="order-search">
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search orders..."
      />

      <div className="sort-buttons">
        <button onClick={() => setSortBy('date')}>Newest</button>
        <button onClick={() => setSortBy('total')}>Highest total</button>
      </div>

      <ul>
        {sortedOrders.map((order, index) => (
          <li key={index}>
            <div className="order-header">
              <strong>{order.product_name}</strong>
              <span>{order.total} €</span>
            </div>
            <div
              className="order-note"
              dangerouslySetInnerHTML={{ __html: order.note }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
