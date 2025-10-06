import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Import common components and pages with file extensions to ensure resolution.
import Navbar from './components/Navbar.jsx';
import Home from './routes/Home.jsx';
import Aboutus from './routes/Aboutus.jsx';
import Login from './routes/Login.jsx';
import Signup from './routes/Signup.jsx';

// Import Admin pages from the 'Admin' folder
import Adminlogin from './routes/Admin/Adminlogin.jsx';
import Addproducts from './routes/Admin/Addproducts.jsx';
import Orders from './routes/Admin/Orders.jsx';
import Hiresnapper from './routes/Admin/Hiresnapper.jsx';
import Received from './routes/Admin/Received.jsx';
import Updateproduct from './routes/Admin/Updateproduct.jsx';

// Import User pages from the 'User' folder
import UserLogin from './routes/User/Userlogin.jsx';
import Accessories from './routes/User/Accessories.jsx';
import Camera from './routes/User/Camera.jsx';
import Cart from './routes/User/Cart.jsx';
import Hiresnapperuser from './routes/User/Hiresnapperuser.jsx';
import Lens from './routes/User/Lens.jsx';
import Payment from './routes/User/Payment.jsx';
import PaymentSuccessful from './routes/User/PaymentSuccessful.jsx';

function App() {
  // State to manage login status and user role throughout the application
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null); // Can be 'user' or 'admin'

  return (
    <div className="flex flex-col min-h-screen">
      {/* The Navbar component receives login state to display the correct links */}
      <Navbar isLoggedIn={isLoggedIn} userRole={userRole} setIsLoggedIn={setIsLoggedIn} setUserRole={setUserRole} />
      <Routes>
        {/* Public Routes - Accessible whether logged in or not */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Aboutus />} />
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} setUserRole={setUserRole} />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Admin Routes */}
        {isLoggedIn && userRole === 'admin' && (
          <>
            
            <Route path="/admin/add-products" element={<Addproducts />} />
            <Route path="/admin/orders" element={<Orders />} />
            <Route path="/admin/hiresnapper" element={<Hiresnapper />} />
            <Route path="/admin/received" element={<Received />} />
            <Route path="/admin/adminlogin" element={<Adminlogin />} />
            <Route path="/admin/update-product" element={<Updateproduct />} />
          </>
        )}

        {/* Protected User Routes */}
        {isLoggedIn && userRole === 'user' && (
          <>
            <Route path="/accessories" element={<Accessories />} />
            <Route path="/camera" element={<Camera />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/hiresnapper-user" element={<Hiresnapperuser />} />
            <Route path="/lens" element={<Lens />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/payment-successful" element={<PaymentSuccessful />} />
          </>
        )}
        
        {/* Redirect Logic */}
        <Route 
          path="*" 
          element={<Navigate to={isLoggedIn ? (userRole === 'admin' ? '/admin/add-products' : '/camera') : '/login'} />} 
        />
      </Routes>
    </div>
  );
}

export default App;