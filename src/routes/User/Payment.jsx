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

/**
 * The main component for the Payment page.
 */
const Payment = () => {
  // URL for a sample QR code image. This points to a service that generates QR codes.
  const qrCodeUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=224x224&data=upi://pay?pa=example@upi&pn=TheClicks&am=100.00&cu=INR';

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
        <div className="w-full max-w-lg border border-gray-300 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Card details</h2>
            <form className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Full Name*</label>
                    <input type="text" placeholder="John Doe" className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Bank Name*</label>
                    <input type="text" placeholder="Example Bank" className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Card Number*</label>
                    <input type="text" placeholder="**** **** **** 1234" className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400" />
                </div>
                <div className="flex gap-4">
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-600 mb-1">Exp Date*</label>
                        <input type="text" placeholder="MM/YY" className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400" />
                    </div>
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-600 mb-1">CVV*</label>
                        <input type="text" placeholder="***" className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400" />
                    </div>
                </div>
                <div className="flex items-end gap-4">
                    <div className="flex-grow">
                        <label className="block text-sm font-medium text-gray-600 mb-1">Enter OTP*</label>
                        <input type="text" placeholder="123456" className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400" />
                    </div>
                    <button type="submit" className="px-8 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition-colors">
                        Pay
                    </button>
                </div>
            </form>

            <div className="text-center my-8">
                <span className="text-gray-500 font-semibold">OR</span>
            </div>

            <div className="flex flex-col items-center">
                <h3 className="text-xl font-bold text-gray-800 mb-4">SCAN HERE TO PAY</h3>
                <img src={qrCodeUrl} alt="QR Code for Payment" className="w-56 h-56" />
            </div>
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

export default Payment;
