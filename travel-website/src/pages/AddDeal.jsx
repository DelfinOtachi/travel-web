import { useState } from 'react';
import axios from 'axios';

export default function AddDeal() {
  const [form, setForm] = useState({
    title: '',
    details: '',
    discount: '',
    validUntil: '',
    imageUrl: ''

  });
  
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/deals', form);
    alert('Deal added!');
    setForm({ title: '', details: '',  discount: '', validUntil: '', imageUrl: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
      <input name="details" placeholder="details" value={form.details} onChange={handleChange} />
      <input name="discount" placeholder="Discount" type="number" value={form.discount} onChange={handleChange} />
      <input name="validUntil" placeholder="valid Until" type="date" value={form.validUntil} onChange={handleChange} />
      <input name="imageUrl" placeholder="Image URL" value={form.imageUrl} onChange={handleChange} />
      <button type="submit">Add Deal</button>
    </form>
  );
}
