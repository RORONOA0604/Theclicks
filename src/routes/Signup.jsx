import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiCamera} from 'react-icons/fi';
//import { FaFacebookF } from 'react-icons/fa';
// --- SVG Icon Components ---
const FaGoogle = ({ className = '' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
);
const FaFacebookF = ({ className = '' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
);
const FaUserCircleIcon = ({ size = 28, className = '' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
    </svg>
);
const FaTwitterf = ({ className = '' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
);

const Signup = () => {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    // Add your signup logic here
    console.log('Signing up...');
    // Redirect to login after signup
    navigate('/login');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      
      {/* Header */}
      <header className="flex justify-between items-center bg-gray-800 text-white px-6 py-4 shadow-md">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <FaUserCircleIcon size={28} /> TheClicks
        </h1>
      </header>

      {/* Signup Card */}
      <main className="flex flex-1 justify-center items-center">
        <div className="bg-white w-[400px] p-6 rounded-lg shadow-xl border border-gray-200">
          <h2 className="text-xl font-semibold text-center mb-4">Create an Account</h2>

          <form onSubmit={handleSignup}>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-2 mb-3 border rounded-md shadow-sm focus:ring-2 focus:ring-yellow-400"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-2 mb-3 border rounded-md shadow-sm focus:ring-2 focus:ring-yellow-400"
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 mb-3 border rounded-md shadow-sm focus:ring-2 focus:ring-yellow-400"
              required
            />
            <button type="submit" className="w-full bg-yellow-500 text-white py-2 rounded-md shadow-md hover:bg-yellow-400 transition">
              Signup
            </button>
          </form>

          <div className="flex items-center my-4">
            <hr className="flex-grow border-gray-300" />
            <span className="px-2 text-gray-500 text-sm">or</span>
            <hr className="flex-grow border-gray-300" />
          </div>

          <div className="flex justify-center gap-6 text-2xl text-gray-600">
            <FaGoogle  className="cursor-pointer hover:text-red-500 transition" />
            <FaFacebookF className="cursor-pointer hover:text-blue-600 transition" />
            <FaXTwitterf className="cursor-pointer hover:text-black transition" />
          </div>

          <div className="text-center mt-4 text-sm">
            <span className="text-gray-600">Already have an account? </span>
            <Link to="/login" className="text-blue-600 hover:underline">
              Login
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 text-sm flex justify-between items-center px-6 py-4 mt-auto">
        <div className="flex gap-4">
          <a href="#" className="hover:text-yellow-400">Terms & Conditions</a>
          <a href="#" className="hover:text-yellow-400">Privacy & Policy</a>
          <p>&copy; 2023 Your Company. All rights reserved.</p>
        </div>
        <div className="flex items-center gap-4">
          <span>Connect with us</span>
          <FaFacebookF className="hover:text-yellow-400 cursor-pointer" />
          <FaTwitterf className="hover:text-yellow-400 cursor-pointer" />
          <FaGoogle  className="hover:text-yellow-400 cursor-pointer" />
        </div>
      </footer>
    </div>
  );
};

export default Signup;
