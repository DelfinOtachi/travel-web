import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


import Home from "./pages/Home";
import Contact from "./pages/Contact";
import DestinationsPage from "./pages/destinations";
import DestinationDetails from "./pages/DestinationDetails";
import DestinationsList from "./pages/DestinationList";
import Hotels from "./pages/Hotels";
import Restaurants from "./pages/Restaurants";
import Activities from "./pages/Activities";
import Login from "./pages/Login";
import Register from "./pages/Register";
import FlightsPage from "./pages/flights";
import HolidayTypes from "./pages/HolidayTypes";
import DealsPage from "./pages/DealsPage";
import PackagesPage from "./pages/PackagesPage";
import PopularDestinations from "./components/PopularDestinations";

// Admin pages
import AddDestination from "./pages/AddDestination";
import AddFlight from "./pages/AddFlight";
import FlightList from "./pages/FlightList";
import AddDeal from "./pages/AddDeal";
import DealList from "./pages/DealsList";
import AddPackage from "./pages/AddPackage";
import PackageList from './pages/PackageList';
import AddBooking from "./pages/AddBooking";
import AddHotel from "./pages/AddHotel";
import HotelsList from './pages/HotelsList';
import BookingsList from './pages/BookingsList';

//admin pages
import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/AdminDashboard";
import AdminRoute from './pages/admin/AdminRoute';
import Users from "./pages/admin/users";


import AdminHotels from "./pages/admin/Hotels";
import AdminBookings from "./pages/admin/Bookings";
import AdminDeals from "./pages/admin/Deals";


import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem("token");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoggedIn(!!token);
    
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setIsLoggedIn(false);
    window.location.href = "/login";
  };

  return (
    <Router>
      <motion.div
        className="min-h-screen bg-gray-100"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.nav
          className="bg-blue-600 text-white p-4 flex flex-wrap justify-between items-center"
          initial={{ y: -50 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-xl font-bold mb-2 sm:mb-0">Travel Explorer</h1>
          <div className="flex flex-wrap gap-4 text-sm items-center">
            <Link to="/">Home</Link>
            <Link to="/destinations">Destinations</Link>
            <Link to="/destinationsList">All Destinations</Link>
            <Link to="/flights">Flights</Link>
            <Link to="/add-flight">Add Flight</Link>
            <Link to="/deals">Deals</Link>
            <Link to="/add-deal">Add Deal</Link>
            <Link to="/packages">Packages</Link>
            <Link to="/add-package">Add Package</Link>
            <Link to="/hotels">Hotels</Link>
            <Link to="/add-hotel">Add Hotel</Link>
            <Link to="/bookings">Bookings</Link>
            <Link to="/add-booking">Add Booking</Link>
            <Link to="/restaurants">Restaurants</Link>
            <Link to="/activities">Activities</Link>
            <Link to="/holidays">Holidays</Link>
            <Link to="/contact">Contact</Link>

            {isLoggedIn ? (
  <div className="flex items-center gap-2">
    <span className="text-white">Hi, {user?.name}</span>
    <button onClick={handleLogout} className="hover:underline text-white">
      Logout
    </button>
  </div>
) : (
  <>
    <Link to="/login">Login</Link>
    <Link to="/register">Register</Link>
  </>
)}


          </div>
        </motion.nav>

        <Routes>
          <Route path="/" element={<><Home /><PopularDestinations /></>} />
          <Route path="/destinations" element={<DestinationsPage />} />
          <Route path="/destinations/:id" element={<DestinationDetails />} />
          <Route path="/destinationsList" element={<DestinationsList />} />
          <Route path="/flights" element={<FlightList />} />
          <Route path="/add-flight" element={<AddFlight />} />
          <Route path="/deals" element={<DealList />} />
          <Route path="/add-deal" element={<AddDeal />} />
          <Route path="/packages" element={<PackageList />} />
          <Route path="/add-package" element={<AddPackage />} />
          <Route path="/hotels" element={<HotelsList />} />
          <Route path="/add-hotel" element={<AddHotel />} />
          <Route path="/bookings" element={<BookingsList />} />
          <Route path="/add-booking" element={<AddBooking />} />
          <Route path="/restaurants" element={<Restaurants />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/holidays" element={<HolidayTypes />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/admin" element={<AdminLayout />}>
  <Route
    path="AdminDashboard"
    element={
      <AdminRoute>
        <Dashboard />
      </AdminRoute>
    }
  />
</Route>


        </Routes>
      </motion.div>
    </Router>
  );
}

export default App;
