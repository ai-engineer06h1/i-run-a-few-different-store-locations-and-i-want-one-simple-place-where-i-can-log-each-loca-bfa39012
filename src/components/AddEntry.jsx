import { useState } from 'react'

function AddEntry({ onBack }) {
  const [form, setForm] = useState({ store: '', sales: '', date: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.store || !form.sales || !form.date) {
      setError('All fields are required');
      return;
    }

    try {
      const response = await fetch('/api/sales/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });
      if (response.ok) {
        onBack();
      } else {
        setError('Failed to add sales entry');
      }
    } catch (error) {
      setError('An error occurred: ' + error.message);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Add Sales Entry</h1>
      {error && <p className="text-red-500 mb-2">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block">Store Name</label>
          <input 
            type="text" 
            name="store" 
            value={form.store} 
            onChange={handleChange} 
            className="w-full px-3 py-2 border rounded focus-visible:ring-primary-color"
          />
        </div>
        <div className="mb-4">
          <label className="block">Sales Amount</label>
          <input 
            type="number" 
            name="sales" 
            value={form.sales} 
            onChange={handleChange} 
            className="w-full px-3 py-2 border rounded focus-visible:ring-primary-color"
          />
        </div>
        <div className="mb-4">
          <label className="block">Date</label>
          <input 
            type="date" 
            name="date" 
            value={form.date} 
            onChange={handleChange} 
            className="w-full px-3 py-2 border rounded focus-visible:ring-primary-color"
          />
        </div>
        <button 
          type="submit" 
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Submit
        </button>
        <button 
          type="button" 
          className="ml-2 px-4 py-2 rounded border hover:bg-gray-200"
          onClick={onBack}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default AddEntry;
