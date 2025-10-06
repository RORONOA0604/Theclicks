import React, { useState } from "react";

const UpdateProduct = () => {
  // Sample product data (replace with API/backend data)
  const [products, setProducts] = useState([
    { id: 1, name: "Sony Alpha A7 III", price: "4800", image: null },
    { id: 2, name: "Canon EOS R5", price: "5200", image: null },
    { id: 3, name: "Nikon Z6 II", price: "4500", image: null },
    { id: 4, name: "Fujifilm X-T4", price: "4000", image: null },
  ]);

  // Handle input changes
  const handleChange = (id, field, value) => {
    setProducts(
      products.map((product) =>
        product.id === id ? { ...product, [field]: value } : product
      )
    );
  };

  // Handle image upload
  const handleImageUpload = (id, file) => {
    setProducts(
      products.map((product) =>
        product.id === id ? { ...product, image: file } : product
      )
    );
  };

  // Handle delete product
  const handleDelete = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
      
      <div className="flex flex-1">
        

        {/* Update Product Grid */}
        <main className="flex-1 p-6">
          <h2 className="text-2xl font-bold mb-6">Update Product</h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center"
              >
                {/* Image Upload */}
                <label className="w-32 h-32 border-2 border-dashed flex items-center justify-center rounded-lg cursor-pointer bg-gray-100 hover:bg-gray-200 mb-3">
                  {product.image ? (
                    <img
                      src={URL.createObjectURL(product.image)}
                      alt="Preview"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <span className="text-gray-500">📷</span>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageUpload(product.id, e.target.files[0])
                    }
                  />
                </label>

                {/* Editable Inputs */}
                <input
                  type="text"
                  value={product.name}
                  onChange={(e) =>
                    handleChange(product.id, "name", e.target.value)
                  }
                  className="w-full border rounded px-2 py-1 mb-2 text-sm"
                  placeholder="Product Name"
                />
                <input
                  type="text"
                  value={product.price}
                  onChange={(e) =>
                    handleChange(product.id, "price", e.target.value)
                  }
                  className="w-full border rounded px-2 py-1 mb-2 text-sm"
                  placeholder="Price"
                />

                {/* Delete Button */}
                <button
                  onClick={() => handleDelete(product.id)}
                  className="text-red-500 hover:text-red-700 text-lg"
                  title="Delete"
                >
                  🗑
                </button>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-gray-700 text-gray-300 text-sm flex justify-between items-center px-6 py-3">
        <div className="flex gap-4">
          <a href="#" className="hover:text-yellow-400">Terms & Conditions</a>
          <a href="#" className="hover:text-yellow-400">Privacy & Policy</a>
        </div>
        <p>&copy; 2023 Your Company. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default UpdateProduct;
