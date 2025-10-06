import React from "react";
import { FiCamera } from 'react-icons/fi'; // Only FiCamera from Feather
import { FaFacebookF, FaTwitter, FaInstagram, FaPhoneAlt, FaYoutube } from 'react-icons/fa'; // Social icons from FontAwesome

const Aboutus = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
      
     <header>
        <button className="bg-yellow-500 text-white px-4 py-1 rounded-md hover:bg-yellow-600 transition-colors shadow-md focus:ring-2 focus:ring-yellow-400 focus:outline-none">
          Signup
        </button>
      </header>

      {/* About Us Section */}
      <main className="flex-1 px-6 md:px-12 py-10">
        <h2 className="text-4xl font-bold text-center mb-8">About Us</h2>

        <div className="space-y-8 text-center text-lg leading-relaxed max-w-4xl mx-auto">
          <p>
            At <span className="font-semibold">The Clicks</span>, we believe that capturing life’s moments should be 
            easy, affordable, and accessible to everyone. Whether you’re a professional 
            photographer, a filmmaker, or just someone looking to document a special occasion, 
            our mission is to provide high-quality cameras and gear without the heavy price tag of ownership.
          </p>

          <p>
            We offer a wide range of equipment — from DSLRs and mirrorless cameras to lenses, 
            tripods, and lighting gear — all maintained to professional standards. With our 
            door-to-door delivery and pickup service, you can focus on your creativity while 
            we handle the logistics. Simply book online, and we’ll deliver your chosen gear to 
            your doorstep and pick it up when you’re done.
          </p>

          <p>
            Our team is passionate about photography and dedicated to offering exceptional 
            customer service, flexible rental plans, and transparent pricing. Whether it’s for 
            a wedding, travel shoot, corporate project, or personal hobby, 
            <span className="font-semibold">The Clicks</span> is here to help bring your vision 
            to life — one click at a time.
          </p>

          <p className="text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla quam velit, vulputate eu 
            pharetra nec, mattis ac neque. Duis vulputate commodo lectus, ac blandit elit tincidunt id. 
            Sed rhoncus, tortor sed eleifend tristique, tortor mauris molestie elit, et lacinia ipsum 
            quam nec dui. Quisque nec mauris sit amet elit iaculis pretium sit amet quis magna. Aenean 
            velit odio, elementum in tempus ut, vehicula eu diam. Pellentesque rhoncus aliquam mattis.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 text-sm flex justify-between items-center px-6 py-4">
        <div className="flex gap-4">
          <a href="#" className="hover:text-yellow-400 transition-colors duration-300">Terms & Conditions</a>
          <a href="#" className="hover:text-yellow-400 transition-colors duration-300">Privacy & Policy</a>
          <p>&copy; 2023 Your Company. All rights reserved.</p>
        </div>
        <div className="flex items-center gap-4">
          <span>Connect with us</span>
          <a href="#" className="hover:text-yellow-400 transition-colors duration-300"><FaFacebookF /></a>
          <a href="#" className="hover:text-yellow-400 transition-colors duration-300"><FaTwitter /></a>
          <a href="#" className="hover:text-yellow-400 transition-colors duration-300"><FaInstagram /></a>
          <a href="#" className="hover:text-yellow-400 transition-colors duration-300"><FaPhoneAlt /></a>
          <a href="#" className="hover:text-yellow-400 transition-colors duration-300"><FaYoutube /></a>
        </div>
      </footer>
    </div>
  );
};

export default Aboutus;