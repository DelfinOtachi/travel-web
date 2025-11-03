import { useState } from 'react';
import axios from 'axios';

export default function AddHotel() {
  const [form, setForm] = useState({
    name: '',
    location: '',
    stars: '',
    price: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/hotels', form);
    alert('Hotel added!');
    setForm({ name: '', location: '', stars: '', price: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <input name="name" placeholder="Hotel Name" value={form.name} onChange={handleChange} />
      <input name="location" placeholder="Location" value={form.location} onChange={handleChange} />
      <input name="stars" placeholder="Star Rating" type="number" value={form.stars} onChange={handleChange} />
      <input name="price" placeholder="Price per Night" type="number" value={form.price} onChange={handleChange} />
      <button type="submit">Add Hotel</button>
    </form>
  );
}
