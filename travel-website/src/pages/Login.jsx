import { useState } from 'react';
import axios from 'axios';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/login', form);
      alert(res.data.message);
      localStorage.setItem('token', res.data.token); // ✅ Save token
      localStorage.setItem('user', JSON.stringify(res.data.user)); // Save user info
      localStorage.setItem('userRole', res.data.user.role); // Assuming you return it


      setForm({ email: '', password: '' });
    } catch (error) {
      alert(error.response?.data?.message || 'Login failed');
    }
  };
  

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />
      <button type="submit">Login</button>
    </form>
  );
}
