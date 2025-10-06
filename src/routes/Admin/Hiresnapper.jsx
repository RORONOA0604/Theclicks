import React, { useState } from "react";
;
const HireSnapper = () => {
  const [snappers, setSnappers] = useState([
    { id: 1, name: "John Carter", price: "2500", rating: 4, image: null },
    { id: 2, name: "Emma Watson", price: "3000", rating: 5, image: null },
    { id: 3, name: "Alex Kim", price: "2200", rating: 3, image: null },
    { id: 4, name: "Sophia Lee", price: "2800", rating: 4, image: null },
  ]);

  // Handle input changes
  const handleChange = (id, field, value) => {
    setSnappers(
      snappers.map((snapper) =>
        snapper.id === id ? { ...snapper, [field]: value } : snapper
      )
    );
  };

  // Handle image upload
  const handleImageUpload = (id, file) => {
    setSnappers(
      snappers.map((snapper) =>
        snapper.id === id ? { ...snapper, image: file } : snapper
      )
    );
  };

  // Handle delete snapper
  const handleDelete = (id) => {
    setSnappers(snappers.filter((snapper) => snapper.id !== id));
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
      
      <div className="flex flex-1">
        

        {/* Hire Snapper Grid */}
        <main className="flex-1 p-6">
          <h2 className="text-2xl font-bold mb-6">Hire Snapper</h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {snappers.map((snapper) => (
              <div
                key={snapper.id}
                className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center"
              >
                {/* Image Upload */}
                <label className="w-32 h-32 border-2 border-dashed flex items-center justify-center rounded-lg cursor-pointer bg-gray-100 hover:bg-gray-200 mb-3">
                  {snapper.image ? (
                    <img
                      src={URL.createObjectURL(snapper.image)}
                      alt="Snapper"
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
                      handleImageUpload(snapper.id, e.target.files[0])
                    }
                  />
                </label>

                {/* Editable Inputs */}
                <input
                  type="text"
                  value={snapper.name}
                  onChange={(e) =>
                    handleChange(snapper.id, "name", e.target.value)
                  }
                  className="w-full border rounded px-2 py-1 mb-2 text-sm"
                  placeholder="Name"
                />
                <input
                  type="text"
                  value={snapper.price}
                  onChange={(e) =>
                    handleChange(snapper.id, "price", e.target.value)
                  }
                  className="w-full border rounded px-2 py-1 mb-2 text-sm"
                  placeholder="Price"
                />

                {/* Rating */}
                <div className="flex mb-2">
                  {Array.from({ length: 5 }, (_, i) => (
                    <span
                      key={i}
                      className={`text-lg ${
                        i < snapper.rating ? "text-yellow-400" : "text-gray-300"
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => handleDelete(snapper.id)}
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
        <div className="flex items-center gap-4">
          
        </div>
      </footer>
    </div>
  );
};

export default HireSnapper;
