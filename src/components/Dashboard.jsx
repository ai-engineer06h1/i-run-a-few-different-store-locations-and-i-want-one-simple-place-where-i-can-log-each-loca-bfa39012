import { useEffect, useState } from 'react'

function Dashboard({ onAddNew }) {
  const [salesEntries, setSalesEntries] = useState([]);

  useEffect(() => {
    async function fetchSales() {
      try {
        const response = await fetch('/api/sales');
        const data = await response.json();
        setSalesEntries(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Failed to fetch sales:', error);
      }
    }

    fetchSales();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Sales Dashboard</h1>
      <button 
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        onClick={onAddNew}
      >
        Add Sales Entry
      </button>
      <div className="mt-4">
        {salesEntries.length === 0 ? (
          <p className="text-gray-600">No sales entries found.</p>
        ) : (
          salesEntries.map((entry, index) => (
            <div key={index} className="border p-4 mb-2 rounded">
              <h2 className="font-semibold">{entry.store}</h2>
              <p>Sales: ${entry.sales}</p>
              <p>Date: {entry.date}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;
