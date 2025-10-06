import React from 'react';

// --- SVG Icon Components ---
// Using inline SVGs to avoid external dependencies.
const FiCameraIcon = ({ size = 24, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
);
const FiUserIcon = ({ size = 24, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
);
const FaFacebookFIcon = ({ size = 24, className = '' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);
const FaTwitterIcon = ({ size = 24, className = '' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
);
const FaInstagramIcon = ({ size = 24, className = '' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);
const CheckmarkBadgeIcon = ({ size = 100, className = '' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-1.992 14.606l-3.52-3.518 1.41-1.41 2.11 2.11 4.6-4.6 1.41 1.41-6.01 6.008z"/>
    </svg>
);

/**
 * The main component for the Payment Successful page.
 */
const PaymentSuccessful = () => {
  // Function to handle the print action
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white min-h-screen flex flex-col font-sans">
      {/* Header Section */}
      <header className="flex justify-between items-center py-4 px-6 md:px-12 bg-gray-700 text-gray-100 shadow-md">
        <div className="flex items-center text-2xl font-bold"><FiCameraIcon className="mr-3" size={30} /><span>TheClicks</span></div>
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <a href="#" className="hover:text-white transition-colors">Hire Snapper</a>
          <a href="#" className="hover:text-white transition-colors">Camera</a>
          <a href="#" className="hover:text-white transition-colors">Lens</a>
          <a href="#" className="hover:text-white transition-colors">Accessories</a>
        </nav>
        <div className="flex items-center space-x-3"><FiUserIcon size={24} /><span>username</span></div>
      </header>

      {/* Main Content Section */}
      <main className="flex-grow container mx-auto px-6 py-10 flex justify-center items-center">
        <div className="w-full max-w-2xl border border-gray-300 rounded-lg p-12 text-center">
            <div className="flex justify-center mb-6">
                <CheckmarkBadgeIcon size={120} className="text-gray-800" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-6">Payment Successful</h1>
            <p className="text-lg text-gray-600 mb-8">Download Receipt</p>
            <button 
              onClick={handlePrint}
              className="px-12 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
            >
              Print
            </button>
        </div>
      </main>

      {/* Footer Section */}
      <footer className="flex flex-col md:flex-row justify-between items-center py-5 px-6 md:px-12 bg-gray-700 text-gray-200 mt-auto">
        <div className="flex space-x-6 mb-4 md:mb-0 text-sm">
          <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
          <a href="#" className="hover:text-white transition-colors">Privacy & Policy</a>
          <p>&copy; 2023 Your Company. All rights reserved.</p>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm">Connect with us</span>
          <div className="flex space-x-4 text-xl">
             <a href="#" aria-label="Facebook" className="hover:text-white transition-colors"><FaFacebookFIcon /></a>
             <a href="#" aria-label="Twitter" className="hover:text-white transition-colors"><FaTwitterIcon /></a>
             <a href="#" aria-label="Instagram" className="hover:text-white transition-colors"><FaInstagramIcon /></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PaymentSuccessful;
