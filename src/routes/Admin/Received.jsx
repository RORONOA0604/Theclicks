import React from "react";

const Received = () => {
  // Sample received orders (later can come from API)
  const receivedOrders = [
    {
      id: 1,
      address:
        "#45, 3rd Main Road, Lakshmi Layout, Bangalore, Karnataka – 560043, India",
      phone: "+91 9876543210",
      customer: "Zoro",
      product: "Sony Alpha A7 III Mirrorless Camera with 28–70mm Lens",
      duration: "4 Days (Door Delivery)",
      price: "₹4,800",
      date: "",
      checked: true,
    },
    {
      id: 2,
      address:
        "#45, 3rd Main Road, Lakshmi Layout, Bangalore, Karnataka – 560043, India",
      phone: "+91 9876543210",
      customer: "Zoro",
      product: "Sony Alpha A7 III Mirrorless Camera with 28–70mm Lens",
      duration: "4 Days (Door Delivery)",
      price: "₹4,800",
      date: "",
      checked: true,
    },
    {
      id: 3,
      address:
        "#45, 3rd Main Road, Lakshmi Layout, Bangalore, Karnataka – 560043, India",
      phone: "+91 9876543210",
      customer: "Zoro",
      product: "Sony Alpha A7 III Mirrorless Camera with 28–70mm Lens",
      duration: "4 Days (Door Delivery)",
      price: "₹4,800",
      date: "",
      checked: true,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
     
      <div className="flex flex-1">
        

        {/* Recived Content */}
        <main className="flex-1 p-6">
          <h2 className="text-2xl font-bold mb-6">Received</h2>

          <div className="space-y-6">
            {receivedOrders.map((order) => (
              <div
                key={order.id}
                className="border rounded-lg p-4 bg-white shadow-sm flex justify-between items-start"
              >
                {/* Left Side - Details */}
                <div>
                  <p>
                    <strong>Address:</strong>
                    <br />
                    {order.address}
                  </p>
                  <p className="mt-2">
                    <strong>Phone:</strong> {order.phone}
                  </p>
                  <p className="mt-2">
                    <strong>Product Ordered:</strong>
                    <br />
                    {order.product}
                  </p>
                  <p className="mt-2">
                    <strong>Rental Duration:</strong> {order.duration}
                  </p>
                  <p className="mt-2 font-semibold">Price: {order.price}</p>
                </div>

                {/* Right Side - Customer + Actions */}
                <div className="flex flex-col items-center gap-3">
                  <p className="font-semibold">{order.customer}</p>
                  <button className="bg-gray-200 hover:bg-gray-300 px-4 py-1 rounded border">
                    Received
                  </button>
                  <input
                    type="date"
                    className="border px-2 py-1 rounded text-sm"
                  />
                  <div className="flex items-center gap-1 text-gray-700">
                    <input
                      type="radio"
                      checked={order.checked}
                      readOnly
                      className="text-purple-600"
                    />
                    <span>Checked</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-gray-700 text-gray-300 text-sm flex justify-between items-center px-6 py-3">
        <div className="flex gap-4">
          <a href="#" className="hover:text-yellow-400">
            Terms & Conditions
          </a>
          <a href="#" className="hover:text-yellow-400">
            Privacy & Policy
          </a>
        </div>
        <p>&copy; 2023 TheClicks. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Received;
