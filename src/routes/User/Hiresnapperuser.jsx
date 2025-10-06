import React from 'react';

// --- SVG Icon Components ---
// Using inline SVGs to avoid external dependencies.
const FiCameraIcon = ({ size = 24, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
);
const FiUserIcon = ({ size = 24, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
);
const FiShoppingCartIcon = ({ size = 24, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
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
const StarIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279L12 18.896l-7.416 4.517 1.48-8.279L0 9.306l8.332-1.151z"/></svg>
);

/**
 * A reusable component to display a single snapper card.
 */
const SnapperCard = ({ name, price, rating, imageUrl }) => {
  return (
    <div className="flex flex-col border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-lg transition-shadow duration-300">
      <img 
        src={'https://t4.ftcdn.net/jpg/02/14/74/61/360_F_214746128_31JkeaP6rU0NzzzdFC4khGkmqc8noe6h.jpg'} 
        alt={name} 
        className="w-full h-48 object-cover bg-gray-100"
        onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/600x400/E2E8F0/4A5568?text=Snapper'; }}
      />
      <div className="p-4 flex flex-col flex-grow">
        <div className="font-semibold text-gray-800 text-lg flex-grow">{name}</div>
        <div className="text-gray-600 font-medium text-base my-2">{price}</div>
        <button className="w-full text-center py-2.5 bg-gray-200 text-gray-800 rounded-md font-semibold cursor-pointer hover:bg-gray-300 transition-colors duration-200">
          Hire
        </button>
        <div className="flex justify-center mt-3">
          {/* Create an array from the rating number to render stars */}
          {Array.from({ length: rating }).map((_, i) => (
            <StarIcon key={i} className="text-gray-800" />
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * The main component for the Hire Snapper page.
 */
const Hiresnapperuser = () => {
  // Mock data for snappers (photographers).
  const snappers = [
    { id: 1, name: 'John Doe', price: '$150/hr', rating: 5, imageUrl: 'https://placehold.co/600x400/E2E8F0/4A5568?text=John+D.' },
    { id: 2, name: 'Jane Smith', price: '$120/hr', rating: 4, imageUrl: 'https://placehold.co/600x400/CBD5E0/4A5568?text=Jane+S.' },
    { id: 3, name: 'Mike Johnson', price: '$180/hr', rating: 5, imageUrl: 'https://placehold.co/600x400/E2E8F0/4A5568?text=Mike+J.' },
    { id: 4, name: 'Emily Davis', price: '$160/hr', rating: 5, imageUrl: 'https://placehold.co/600x400/CBD5E0/4A5568?text=Emily+D.' },
    { id: 5, name: 'Chris Lee', price: '$100/hr', rating: 3, imageUrl: 'https://placehold.co/600x400/E2E8F0/4A5568?text=Chris+L.' },
    { id: 6, name: 'Sarah Wilson', price: '$200/hr', rating: 5, imageUrl: 'https://placehold.co/600x400/CBD5E0/4A5568?text=Sarah+W.' },
    { id: 7, name: 'David Brown', price: '$130/hr', rating: 4, imageUrl: 'https://placehold.co/600x400/E2E8F0/4A5568?text=David+B.' },
    { id: 8, name: 'Laura Taylor', price: '$175/hr', rating: 5, imageUrl: 'https://placehold.co/600x400/CBD5E0/4A5568?text=Laura+T.' },
  ];

  return (
    <div className="bg-white min-h-screen flex flex-col font-sans">
     
      {/* Main Content Section */}
      <main className="flex-grow container mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">Hire Snapper</h1>
          {/*<FiShoppingCartIcon size={36} className="text-gray-700 cursor-pointer hover:text-black transition-colors" />*/}
        </div>
        
        {/* Responsive Snapper Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {snappers.map((snapper) => (
            <SnapperCard key={snapper.id} {...snapper} />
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
             <a href="#" aria-label="Facebook" className="hover:text-white transition-colors"><FaFacebookFIcon /></a>
             <a href="#" aria-label="Twitter" className="hover:text-white transition-colors"><FaTwitterIcon /></a>
             <a href="#" aria-label="Instagram" className="hover:text-white transition-colors"><FaInstagramIcon /></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Hiresnapperuser;
