import React from 'react';

// --- SVG Icon Components ---
// Using inline SVGs to avoid external dependencies.
const FiCamera  = ({ size = 24, className = '' }) => (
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

/**
 * A reusable component to display a single product card with static data.
 * @param {object} props - The properties for the component.
 * @param {string} props.name - The name of the product.
 * @param {string} props.price - The price of the product.
 * @param {string} props.imageUrl - The URL for the product image.
 */
const ProductCard = ({ name, price, imageUrl }) => {
  return (
    <div className="flex flex-col border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-lg transition-shadow duration-300 ease-in-out">
      {/* Product Image */}
      <img 
        src={'https://images.unsplash.com/photo-1624913503273-5f9c4e980dba?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bmlrb24lMjBjYW1lcmF8ZW58MHx8MHx8fDA%3D'} 
        alt={name} 
        className="w-full h-48 object-cover"
        onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/600x400/E2E8F0/4A5568?text=Image+Not+Found'; }}
      />
      
      {/* Product Information Section */}
      <div className="p-4 flex flex-col flex-grow space-y-3">
        <div className="font-semibold text-gray-800 text-lg flex-grow">{name}</div>
        <div className="text-gray-600 font-medium text-base">{price}</div>
        <button className="w-full text-center py-2.5 mt-2 bg-gray-200 text-gray-800 rounded-md font-semibold cursor-pointer hover:bg-gray-300 transition-colors duration-200">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

/**
 * The main component for the Camera page, now with static product data.
 */
const Camera = () => {
  // Static data for camera products.
  const products = [
    { id: 1, name: 'Canon EOS R6 Mark II', price: '$2,499.00', imageUrl: 'https://placehold.co/600x400/E2E8F0/4A5568?text=EOS+R6' },
    { id: 2, name: 'Sony Alpha a7 IV', price: '$2,498.00', imageUrl: 'https://placehold.co/600x400/CBD5E0/4A5568?text=Alpha+a7' },
    { id: 3, name: 'Nikon Z8', price: '$3,996.95', imageUrl: 'https://placehold.co/600x400/E2E8F0/4A5568?text=Nikon+Z8' },
    { id: 4, name: 'Fujifilm X-T5', price: '$1,699.00', imageUrl: 'https://placehold.co/600x400/CBD5E0/4A5568?text=X-T5' },
    { id: 5, name: 'Panasonic Lumix S5 IIX', price: '$2,197.99', imageUrl: 'https://placehold.co/600x400/E2E8F0/4A5568?text=Lumix+S5' },
    { id: 6, name: 'Leica Q3', price: '$5,995.00', imageUrl: 'https://placehold.co/600x400/CBD5E0/4A5568?text=Leica+Q3' },
    { id: 7, name: 'Blackmagic Cinema Camera', price: '$2,595.00', imageUrl: 'https://placehold.co/600x400/E2E8F0/4A5568?text=Cinema' },
    { id: 8, name: 'OM SYSTEM OM-1', price: '$2,199.99', imageUrl: 'https://placehold.co/600x400/CBD5E0/4A5568?text=OM-1' },
  ];

  return (
    <div className="bg-white min-h-screen flex flex-col font-sans">
      

      {/* Main Content Section */}
      <main className="flex-grow container mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">Camera</h1>
          {/*<FiShoppingCartIcon size={36} className="text-gray-700 cursor-pointer hover:text-black transition-colors" />*/}
        </div>
        
        {/* Responsive Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} name={product.name} price={product.price} imageUrl={product.imageUrl} />
          ))}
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

export default Camera;
