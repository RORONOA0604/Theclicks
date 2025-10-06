import React, { useState } from 'react';

// --- SVG Icon Components ---
// Using inline SVGs to avoid external dependencies and potential build errors.
const FiCamera = ({ size = 24, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
);
const FiUserIcon = ({ size = 24, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
);
const FiShoppingCartIcon = ({ size = 24, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
);
const FaFacebookF = ({ size = 24, className = '' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);
const FaTwitterf = ({ size = 24, className = '' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
);
const FaInstagramIcon = ({ size = 24, className = '' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);
const MinusCircleIcon = ({ size = 24, className = '' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><line x1="8" y1="12" x2="16" y2="12"></line></svg>
);

/**
 * A component to display a single item within the shopping cart.
 */
const CartItem = ({ item }) => {
    return (
        <div className="flex items-center justify-between border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-gray-100 rounded-md flex items-center justify-center">
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover rounded-md" />
                </div>
                <span className="font-semibold text-gray-800">{item.name}</span>
            </div>
            <div className="flex items-center gap-12 text-gray-600">
                <span>{item.price}</span>
                <span>{item.quantity}</span>
                <span>{item.total}</span>
            </div>
            <button className="text-gray-500 hover:text-red-600">
                <MinusCircleIcon size={28} />
            </button>
        </div>
    );
};

/**
 * The main component for the Cart page.
 */
const Cart = () => {
  // Mock data for the cart items.
  const cartItems = [
    { id: 1, name: 'Canon EOS R6', price: '$2,499.00', quantity: 1, total: '$2,499.00', imageUrl: 'https://placehold.co/200x200/E2E8F0/4A5568?text=EOS+R6' },
    { id: 2, name: 'Sony Alpha a7', price: '$2,498.00', quantity: 1, total: '$2,498.00', imageUrl: 'https://placehold.co/200x200/CBD5E0/4A5568?text=Alpha+a7' },
    { id: 3, name: 'Nikon Z8', price: '$3,996.95', quantity: 1, total: '$3,996.95', imageUrl: 'https://placehold.co/200x200/E2E8F0/4A5568?text=Nikon+Z8' },
    { id: 4, name: 'Fujifilm X-T5', price: '$1,699.00', quantity: 1, total: '$1,699.00', imageUrl: 'https://placehold.co/200x200/CBD5E0/4A5568?text=X-T5' },
  ];

  const [paymentMethod, setPaymentMethod] = useState('upi');

  return (
    <div className="bg-white min-h-screen flex flex-col font-sans">
      
      {/* Main Content Section */}
      <main className="flex-grow container mx-auto px-6 py-10">
        <div className="flex items-center gap-4 mb-8">
            <FiShoppingCartIcon size={40} className="text-gray-800" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800">Cart Details</h1>
        </div>
        
        <div className="mb-8">
            <input type="text" placeholder="Address" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400" />
        </div>

        <div className="space-y-4">
            {cartItems.map(item => <CartItem key={item.id} item={item} />)}
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-6">
                    <span className="font-semibold text-lg text-gray-700">Payment Method</span>
                    <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="payment" value="upi" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="form-radio h-5 w-5 text-gray-600"/>
                            <span>UPI</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="payment" value="cash" checked={paymentMethod === 'cash'} onChange={() => setPaymentMethod('cash')} className="form-radio h-5 w-5 text-gray-600"/>
                            <span>CASH</span>
                        </label>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <span className="font-bold text-2xl text-gray-800">Grand Total</span>
                    <span className="font-bold text-2xl text-gray-800">$10,692.95</span>
                </div>
            </div>
            <div className="flex justify-end mt-6">
                <button className="px-10 py-3 bg-gray-300 text-gray-800 font-semibold rounded-lg hover:bg-gray-400 transition-colors">
                    Pay
                </button>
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
             <a href="#" aria-label="Facebook" className="hover:text-white transition-colors"><FaFacebookF /></a>
             <a href="#" aria-label="Twitter" className="hover:text-white transition-colors"><FaTwitterf /></a>
             <a href="#" aria-label="Instagram" className="hover:text-white transition-colors"><FaInstagramIcon /></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Cart;
