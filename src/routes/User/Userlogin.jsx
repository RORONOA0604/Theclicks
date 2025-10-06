import React, { useState } from "react";

const UserLogin = () => {
  const [location, setLocation] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [search, setSearch] = useState("");

  const [popularRents, setPopularRents] = useState([
    { id: 1, name: "Canon EOS 5D", image: null },
    { id: 2, name: "Sony A7 III", image: null },
    { id: 3, name: "Nikon Z6 II", image: null },
    { id: 4, name: "DJI Drone", image: null },
    { id: 5, name: "GoPro Hero 10", image: null },
  ]);

  const handleAddToCart = (item) => {
    alert(`${item.name} added to cart! 🛒`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <nav className="bg-gray-700 text-white flex justify-between items-center px-6 py-4 shadow-md">
        <h1 className="text-2xl font-bold">📸 TheClicks</h1>
        <ul className="flex gap-6">
          <li><a href="#" className="hover:text-yellow-400">Hire Snapper</a></li>
          <li><a href="#" className="hover:text-yellow-400">Camera</a></li>
          <li><a href="#" className="hover:text-yellow-400">Lens</a></li>
          <li><a href="#" className="hover:text-yellow-400">Accessories</a></li>
          <li><a href="#" className="hover:text-yellow-400">About Us</a></li>
        </ul>
        <div className="flex items-center gap-2 cursor-pointer">
          <span className="font-medium">Username</span>
          <div className="bg-white text-gray-700 rounded-full w-8 h-8 flex items-center justify-center">
            👤
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gray-200 flex flex-col items-center justify-center py-12 px-6">
        <div className="flex gap-4 mb-6 flex-wrap justify-center">
          <input
            type="text"
            placeholder="📍 Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="px-4 py-2 border rounded-lg w-48"
          />
          <input
            type="date"
            value={deliveryDate}
            onChange={(e) => setDeliveryDate(e.target.value)}
            className="px-4 py-2 border rounded-lg"
          />
          <input
            type="date"
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
            className="px-4 py-2 border rounded-lg"
          />
        </div>

        {/* Hero Image */}
        <div className="w-full max-w-3xl h-60 bg-gray-400 rounded-lg flex items-center justify-center mb-6">
          <span className="text-white text-xl">Hero Banner Image</span>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="🔍 Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 border rounded-lg w-96"
        />
      </section>

      {/* Popular Rents */}
      <section className="p-6">
        <h2 className="text-2xl font-bold mb-4">🔥 Popular Rents</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {popularRents.map((item) => (
            <div
              key={item.id}
              className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center"
            >
              <div className="w-32 h-32 bg-gray-300 rounded-md flex items-center justify-center mb-3">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover rounded-md"
                  />
                ) : (
                  <span className="text-gray-500">📷</span>
                )}
              </div>
              <p className="font-medium mb-2">{item.name}</p>
              <button
                onClick={() => handleAddToCart(item)}
                className="bg-purple-600 text-white px-4 py-1 rounded hover:bg-purple-700"
              >
                Add to cart
              </button>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center mt-6">
          <button className="border px-6 py-2 rounded-lg hover:bg-gray-100">
            View All
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-700 text-gray-300 text-sm flex justify-between items-center px-6 py-3 mt-auto">
        <div className="flex gap-4">
          <a href="#" className="hover:text-yellow-400">Terms & Conditions</a>
          <a href="#" className="hover:text-yellow-400">Privacy & Policy</a>
        </div>
        <div className="flex items-center gap-4">
          <span>Connect with us</span>
          <a href="#" className="hover:text-yellow-400">📘</a>
          <a href="#" className="hover:text-yellow-400">✉️</a>
          <a href="#" className="hover:text-yellow-400">📞</a>
          <a href="#" className="hover:text-yellow-400">📷</a>
          <a href="#" className="hover:text-yellow-400">▶️</a>
        </div>
      </footer>
    </div>
  );
};

export default UserLogin;
