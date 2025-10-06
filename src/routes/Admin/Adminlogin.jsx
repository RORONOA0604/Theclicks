import React from "react";
import { FiCamera } from 'react-icons/fi';    
import { FaFacebookF } from 'react-icons/fa';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell,
  LineChart, Line
} from "recharts";

const Adminlogin = () => {
  // Sample chart data
  const barData = [
    { name: "Jan", demand: 12, orders: 18, supply: 15 },
    { name: "Feb", demand: 8, orders: 22, supply: 20 },
    { name: "Mar", demand: 15, orders: 25, supply: 18 },
  ];

  const pieData = [
    { name: "Orders", value: 6 },
    { name: "Received", value: 1 },
    { name: "Need to Deliver", value: 3 },
  ];

  const COLORS = ["#6a0dad", "#8a2be2", "#ff1493"];

  const lineData = [
    { month: "Jan", profit: 2000 },
    { month: "Feb", profit: 4000 },
    { month: "Mar", profit: 6000 },
    { month: "Apr", profit: 6000 },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
      

      <div className="flex flex-1">
       

        {/* Dashboard Content */}
        <main className="flex-1 p-6">
          <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

          <div className="grid grid-cols-2 gap-8">
            {/* Bar Chart */}
            <div className="bg-white p-4 rounded-lg shadow-md">
              <h3 className="text-center mb-2 font-semibold">Market Demand</h3>
              <BarChart width={350} height={250} data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="demand" fill="#8B4513" />
                <Bar dataKey="orders" fill="#FF1493" />
                <Bar dataKey="supply" fill="#4B4B4B" />
              </BarChart>
            </div>

            {/* Pie Chart */}
            <div className="bg-white p-4 rounded-lg shadow-md">
              <h3 className="text-center mb-2 font-semibold">Shipments</h3>
              <PieChart width={350} height={250}>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </div>

            {/* Line Chart */}
            <div className="col-span-2 bg-white p-4 rounded-lg shadow-md flex justify-center">
              <div>
                <h3 className="text-center mb-2 font-semibold">Monthly Profit</h3>
                <LineChart width={600} height={250} data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="profit" stroke="#228B22" activeDot={{ r: 8 }} />
                </LineChart>
              </div>
            </div>
          </div>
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

export default Adminlogin;
