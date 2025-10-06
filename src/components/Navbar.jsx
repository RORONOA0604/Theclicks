import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiCamera, FiUser, FiShoppingCart, FiMenu, FiX } from 'react-icons/fi';

const Navbar = ({ isLoggedIn, userRole, setIsLoggedIn, setUserRole }) => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    navigate('/login');
  };

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <header className="flex justify-between items-center py-4 px-6 md:px-12 bg-gray-800 text-gray-100 shadow-lg">
      <Link to="/" className="flex items-center text-2xl font-bold hover:text-white transition-colors duration-300">
        <FiCamera className="mr-3" size={30} />
        <span>TheClicks</span>
      </Link>

      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
        {isLoggedIn ? (
          userRole === 'admin' ? (
            <>
              <Link to="/admin/adminlogin" className="hover:text-white transition-colors duration-300">Dashboard</Link>
              <Link to="/admin/add-products" className="hover:text-white transition-colors duration-300">Add Products</Link>
              <Link to="/admin/orders" className="hover:text-white transition-colors duration-300">Orders</Link>
              <Link to="/admin/hiresnapper" className="hover:text-white transition-colors duration-300">Hire Snapper</Link>
              <Link to="/admin/received" className="hover:text-white transition-colors duration-300">Received</Link>
              <Link to="/admin/update-product" className="hover:text-white transition-colors duration-300">Update Products</Link>
            </>
          ) : (
            <>
              <Link to="/hiresnapper-user" className="hover:text-white transition-colors duration-300">Hire Snapper</Link>
              <Link to="/camera" className="hover:text-white transition-colors duration-300">Camera</Link>
              <Link to="/lens" className="hover:text-white transition-colors duration-300">Lens</Link>
              <Link to="/accessories" className="hover:text-white transition-colors duration-300">Accessories</Link>
              <Link to="/about" className="hover:text-white transition-colors duration-300">About Us</Link>
              <Link to="/cart" className="flex items-center hover:text-white transition-colors duration-300">
                <FiShoppingCart size={20} className="mr-1" /> Cart
              </Link>
            </>
          )
        ) : (
          <Link to="/about" className="hover:text-white transition-colors duration-300">About Us</Link>
        )}
      </nav>

      {/* User Profile/Logout */}
      <div className="hidden md:flex items-center space-x-4">
        {isLoggedIn ? (
          <>
            <div className="flex items-center space-x-3">
              <FiUser size={24} />
              <span>{userRole === 'admin' ? 'Admin' : 'User'}</span>
            </div>
            <button onClick={handleLogout} className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300 shadow-md">Logout</button>
          </>
        ) : (
          <Link to="/login" className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300 shadow-md">Login</Link>
        )}
      </div>

      {/* Mobile Hamburger */}
      <button className="md:hidden text-3xl" onClick={toggleMobileMenu}>
        {isMobileMenuOpen ? <FiX /> : <FiMenu />}
      </button>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <nav className="absolute top-16 left-0 w-full bg-gray-800 p-6 flex flex-col space-y-4 md:hidden z-50 shadow-lg">
          {isLoggedIn ? (
            userRole === 'admin' ? (
              <>
                <Link to="/admin/adminlogin" onClick={toggleMobileMenu}>Adminlogin</Link>
                <Link to="/admin/add-products" onClick={toggleMobileMenu}>Add Products</Link>
                <Link to="/admin/orders" onClick={toggleMobileMenu}>Orders</Link>
                <Link to="/admin/hiresnapper" onClick={toggleMobileMenu}>Hire Snapper</Link>
                <Link to="/admin/received" onClick={toggleMobileMenu}>Received</Link>
                <Link to="/admin/update-product" onClick={toggleMobileMenu}>Update Products</Link>
              </>
            ) : (
              <>
                <Link to="/hiresnapper-user" onClick={toggleMobileMenu}>Hire Snapper</Link>
                <Link to="/camera" onClick={toggleMobileMenu}>Camera</Link>
                <Link to="/lens" onClick={toggleMobileMenu}>Lens</Link>
                <Link to="/accessories" onClick={toggleMobileMenu}>Accessories</Link>
                <Link to="/cart" onClick={toggleMobileMenu} className="flex items-center">
                  <FiShoppingCart size={20} className="mr-1" /> Cart
                </Link>
              </>
            )
          ) : (
            <Link to="/about" onClick={toggleMobileMenu}>About Us</Link>
          )}
          {isLoggedIn ? (
            <button onClick={() => { handleLogout(); toggleMobileMenu(); }} className="bg-yellow-500 text-white px-4 py-2 rounded-md">Logout</button>
          ) : (
            <Link to="/login" onClick={toggleMobileMenu} className="bg-yellow-500 text-white px-4 py-2 rounded-md">Login</Link>
          )}
        </nav>
      )}
    </header>
  );
};

export default Navbar;