import { useState } from 'react';
import axios from 'axios';

export default function AddFlight() {
  const [form, setForm] = useState({
    airline: '',
    from: '',
    to: '',
    price: '',
    flightType: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/flights', form);
    alert('Flight added!');
    setForm({ airline: '', from: '', to: '', price: '', flightType: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <input name="airline" placeholder="Airline" value={form.airline} onChange={handleChange} />
      <input name="from" placeholder="From" value={form.from} onChange={handleChange} />
      <input name="to" placeholder="To" value={form.to} onChange={handleChange} />
      <input name="price" placeholder="Price" type="number" value={form.price} onChange={handleChange} />
      <input name="flightType" placeholder="Flight Type" value={form.flightType} onChange={handleChange} />
      <button type="submit">Add Flight</button>
    </form>
  );
}
