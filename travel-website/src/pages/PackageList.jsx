import { useEffect, useState } from 'react';
import axios from 'axios';

export default function PackageList() {
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/package/packages')
      .then((res) => {
        //console.log('Fetched packages:', res.data); // Check this in browser console
        setPackages(res.data);
      })
      .catch((err) => console.error('Error fetching packages:', err));
  }, []);
  
  

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Travel Packages</h2>
      {packages.map((p, i) => (
        <div key={i} className="border p-2 mb-2">
<img src={p.imageUrl} alt={p.title} className="w-32 h-32 object-cover" />
          <p><strong>{p.name}</strong> - {p.country}</p>
          <p>{p.description}</p>
          <p><strong>Days:</strong> {p.days}</p>
          <p><strong>Price:</strong> ${p.price}</p>
        </div>
      ))}
    </div>
  );
}
