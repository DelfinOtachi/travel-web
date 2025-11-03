import { useState } from 'react';
import axios from 'axios';

export default function AddPackage() {
  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    duration: '',
    includes: '',
    imageUrl: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...form,
        price: Number(form.price),
        includes: form.includes.split(',').map(i => i.trim()) // convert string to array
      };

      const response = await axios.post('http://localhost:5000/api/package/packages', payload); // ✅ Cort

      alert('Package added!');
      setForm({
        title: '',
        description: '',
        price: '',
        duration: '',
        includes: '',
        imageUrl: ''
      });
    } catch (error) {
      console.error('Failed to add package:', error.response?.data || error.message);
      alert('Failed to add package');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
      <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
      <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} />
      <input name="duration" placeholder="Duration" value={form.duration} onChange={handleChange} />
      <input name="includes" placeholder="Includes (comma separated)" value={form.includes} onChange={handleChange} />
      <input name="imageUrl" placeholder="Image URL" value={form.imageUrl} onChange={handleChange} />
      <button type="submit">Add Package</button>
    </form>
  );
}
