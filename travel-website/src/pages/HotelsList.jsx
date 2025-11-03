import { useEffect, useState } from 'react';
import axios from 'axios';

export default function HotelsList() {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/hotels')
      .then(res => setHotels(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Hotels</h2>
      <ul className="space-y-2">
        {hotels.map(hotel => (
          <li key={hotel._id} className="border p-4 rounded shadow">
            <h3 className="text-lg font-semibold">{hotel.name}</h3>
            <p>{hotel.location}</p>
            <p>Price: ${hotel.price}</p>
            <p>Rating: {hotel.rating}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
