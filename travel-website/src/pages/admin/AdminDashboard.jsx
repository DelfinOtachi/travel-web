import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AdminDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token'); // Get the token from localStorage

    if (!token) {
      // Redirect to login if no token exists
      window.location.href = '/login';
      return;
    }

    // Make the API call to fetch the admin dashboard data
    axios.get('/api/admin/dashboard', {
      headers: {
        Authorization: `Bearer ${token}` // Send the token as Authorization header
      }
    })
    .then(res => {
      setDashboardData(res.data); // Save the response data to the state
    })
    .catch(err => {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to load dashboard data');
    });
  }, []); // Empty dependency array means this runs once on component mount

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      <h1>Admin Dashboard</h1>
      {dashboardData ? (
        <div>
          <p>Users: {dashboardData.users}</p>
          <p>Hotels: {dashboardData.hotels}</p>
          <p>Bookings: {dashboardData.bookings}</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default AdminDashboard;
