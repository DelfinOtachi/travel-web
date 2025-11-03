import { useEffect, useState } from 'react';
import axios from 'axios';

export default function DealsList() {
  const [deals, setDeals] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/deals')
      .then(res => setDeals(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Deals</h2>
      <ul className="space-y-2">
        {deals.map(deal => (
          <li key={deal._id} className="border p-4 rounded shadow">
            <img src={deal.imageUrl} alt={deal.title} className="w-32 h-32 object-cover" />

            <h3 className="text-lg font-semibold">{deal.title}</h3>
            <p>{deal.details}</p>
            <p>Discount: {deal.discount}%</p>
            <p>Valid until: {deal.validUntil}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
