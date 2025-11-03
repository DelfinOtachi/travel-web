import { useEffect, useState } from 'react';
import axios from 'axios';

export default function DealList() {
  const [deals, setDeals] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/deals').then((res) => setDeals(res.data));
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Available Deals</h2>
      {deals.map((d, i) => (
        <div key={i} className="border p-2 mb-2">
          <img src={d.image} alt={d.title} className="w-32" />
          <p><strong>{d.title}</strong></p>
          <p>{d.description}</p>
          <p><strong>Discount:</strong> {d.discount}</p>
        </div>
      ))}
    </div>
  );
}
