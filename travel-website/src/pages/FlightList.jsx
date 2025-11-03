import { useEffect, useState } from 'react';
import axios from 'axios';

export default function FlightList() {
  const [flights, setFlights] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/flights').then((res) => setFlights(res.data));
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">All Flights</h2>
      {flights.map((f, i) => (
        <div key={i} className="border p-2 mb-2">
          <p><strong>Airline:</strong> {f.airline}</p>
          <p><strong>From:</strong> {f.from}</p>
          <p><strong>To:</strong> {f.to}</p>
          <p><strong>Type:</strong> {f.flightType}</p>
          <p><strong>Price:</strong> ${f.price}</p>
        </div>
      ))}
    </div>
  );
}
