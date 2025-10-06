import React from "react";
import { FaUserCircle, FaFacebook, FaInstagram, FaPhone, FaYoutube } from "react-icons/fa";

const Home = () => {
  const products = [
    { id: 1, name: "Canon EOS 5D", image: "https://via.placeholder.com/150" },
    { id: 2, name: "Nikon D850", image: "https://via.placeholder.com/150" },
    { id: 3, name: "Sony Alpha A7", image: "https://via.placeholder.com/150" },
    { id: 4, name: "DJI Drone", image: "https://via.placeholder.com/150" },
    { id: 5, name: "GoPro Hero 10", image: "https://via.placeholder.com/150" },
  ];

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-[1200px] h-[1080px] bg-white shadow-xl rounded-lg overflow-hidden flex flex-col">
        
        {/* Header */}
        {/*<header className="flex justify-between items-center bg-gray-800 text-white px-6 py-4 shadow-md">
          <h1 className="text-2xl font-bold">TheClicks</h1>
          <nav className="flex gap-6 text-sm font-medium">
            <a href="#" className="hover:text-yellow-400">Hire Snapper</a>
            <a href="#" className="hover:text-yellow-400">Camera</a>
            <a href="#" className="hover:text-yellow-400">Lens</a>
            <a href="#" className="hover:text-yellow-400">Accessories</a>
            <a href="#" className="hover:text-yellow-400">About Us</a>
          </nav>
          <button className="flex items-center gap-2 bg-yellow-500 px-4 py-2 rounded-full hover:bg-yellow-400 transition">
            <FaUserCircle size={20} /> Login/Signup
          </button>
        </header>*/}

        {/* Search Section */}
        <section className="flex flex-col items-center bg-gradient-to-b from-gray-50 to-gray-200 py-8">
          {/* Location & Dates */}
          <div className="flex gap-4 mb-4">
            <input type="text" placeholder="Location" className="border rounded-full px-4 py-2 shadow-sm focus:ring focus:ring-yellow-300" />
            <input type="date" className="border rounded px-3 py-2 shadow-sm" />
            <input type="date" className="border rounded px-3 py-2 shadow-sm" />
          </div>
          
          {/* Hero Banner */}
          <div className="w-[600px] h-[200px]  bg-gray-300 rounded-lg shadow-inner mb-4 flex justify-center items-center">
            Hero Banner
          </div>

          {/* Search */}
          <input type="text" placeholder="Search" className="border rounded-full px-4 py-2 w-[400px] shadow-sm focus:ring focus:ring-yellow-300" />
        </section>

        {/* Popular Rents */}
        <section className="flex-1 px-6 py-4">
          <h2 className="text-2xl font-extrabold mb-6 text-gray-700">POPULAR RENTS</h2>
          <div className="grid grid-cols-5 gap-4">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition p-4 flex flex-col items-center">
                <img src={product.image} alt={product.name} className="w-24 h-24 object-cover mb-3 rounded" />
                <p className="font-bold">{product.name}</p>
                <button className="mt-2 bg-yellow-500 text-white px-3 py-1 rounded-full hover:bg-yellow-400 transition">
                  Add to cart
                </button>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-6">
            <button className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition">
              View All
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-800 text-gray-300 text-sm flex justify-between items-center px-6 py-4">
          <div className="flex gap-4">
            <a href="#" className="hover:text-yellow-400">Terms & Conditions</a>
            <a href="#" className="hover:text-yellow-400">Privacy & Policy</a>
            <p>&copy; 2023 Your Company. All rights reserved.</p>
          </div>
          <div className="flex items-center gap-4">
            <span>Connect with us</span>
            <FaFacebook className="hover:text-yellow-400 cursor-pointer" />
            <FaInstagram className="hover:text-yellow-400 cursor-pointer" />
            <FaPhone className="hover:text-yellow-400 cursor-pointer" />
            <FaYoutube className="hover:text-yellow-400 cursor-pointer" />
          </div>
        </footer>

      </div>
    </div>
  );
};

export default Home;
