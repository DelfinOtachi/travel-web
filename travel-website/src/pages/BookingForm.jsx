// Booking Form Section
export const BookingForm = () => {
    return (
      <section className="p-6 bg-white">
        <h2 className="text-2xl font-bold mb-4">Book Your Trip</h2>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Full Name" className="border p-2 rounded" />
          <input type="email" placeholder="Email" className="border p-2 rounded" />
          <input type="date" className="border p-2 rounded" />
          <input type="number" placeholder="Number of Travelers" className="border p-2 rounded" />
          <textarea placeholder="Special Requests" className="border p-2 rounded md:col-span-2"></textarea>
          <button className="bg-blue-600 text-white px-6 py-2 rounded md:col-span-2">Submit</button>
        </form>
      </section>
    );
  };