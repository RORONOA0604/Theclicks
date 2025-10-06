import React, { useState } from "react";
import { FiCamera } from 'react-icons/fi';
import { FaFacebookF } from 'react-icons/fa';
const AddProducts = () => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Product Added:", formData);
    alert("Product added successfully!");
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
      

      <div className="flex flex-1">
        

        {/* Add Products Form */}
        <main className="flex-1 p-6">
          <h2 className="text-2xl font-bold mb-6">Add Products</h2>

          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-lg shadow-md max-w-3xl"
          >
            <div className="flex gap-6">
              {/* Image Upload */}
              <label className="w-40 h-40 border-2 border-dashed flex items-center justify-center rounded-lg cursor-pointer bg-gray-100 hover:bg-gray-200">
                {formData.image ? (
                  <img
                    src={URL.createObjectURL(formData.image)}
                    alt="Preview"
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <span className="text-gray-500">Add Image</span>
                )}
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  className="hidden"
                  onChange={handleChange}
                />
              </label>

              {/* Form Fields */}
              <div className="flex-1 space-y-3">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                />
                <input
                  type="text"
                  name="price"
                  placeholder="Price"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                />
                <input
                  type="text"
                  name="category"
                  placeholder="Category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
            </div>

            {/* Description */}
            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full border rounded px-3 py-2 mt-4"
            />

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-4 px-6 py-2 bg-gray-700 text-white rounded hover:bg-gray-800"
            >
              Add
            </button>
          </form>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-gray-700 text-gray-300 text-sm flex justify-between items-center px-6 py-3">
        <div className="flex gap-4">
          <a href="#" className="hover:text-yellow-400">Terms & Conditions</a>
          <a href="#" className="hover:text-yellow-400">Privacy & Policy</a>
        </div>
        <p>&copy; 2023 TheClicks. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default AddProducts;
