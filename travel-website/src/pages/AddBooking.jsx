import { useState } from 'react';
import axios from 'axios';

export default function AddBooking() {
  const [form, setForm] = useState({
    customerName: '',
    email: '',
    phone: '',
    destination: '',
    flight: '',
    hotel: '',
    date: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');

    if (!token) {
      alert('You must be logged in to book.');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/bookings', form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert('Booking made!');
      setForm({
        customerName: '',
        email: '',
        phone: '',
        destination: '',
        flight: '',
        hotel: '',
        date: '',
      });
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Failed to make booking');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <input name="customerName" placeholder="Your Name" value={form.customerName} onChange={handleChange} />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
      <input name="destination" placeholder="Destination" value={form.destination} onChange={handleChange} />
      <input name="flight" placeholder="Flight" value={form.flight} onChange={handleChange} />
      <input name="hotel" placeholder="Hotel" value={form.hotel} onChange={handleChange} />
      <input name="date" type="date" value={form.date} onChange={handleChange} />

      <button type="submit">Book</button>
    </form>
  );
}
