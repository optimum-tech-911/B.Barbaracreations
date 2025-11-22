import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { ANALYTICS_DATA, MONTHLY_SALES } from '../constants';

const COLORS = ['#D4AF37', '#1A1A1A', '#C0A080', '#E8DCCA'];

const AdminDashboard: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 font-serif">Tableau de Bord Artisan</h2>
          <p className="text-gray-500">Overview of sales performance and inventory distribution.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
             <p className="text-sm font-medium text-gray-400 uppercase">Total Revenue</p>
             <p className="text-2xl font-bold text-brand-dark">15,230 €</p>
             <span className="text-green-500 text-xs font-bold">+12% this month</span>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
             <p className="text-sm font-medium text-gray-400 uppercase">Orders</p>
             <p className="text-2xl font-bold text-brand-dark">142</p>
             <span className="text-brand-gold text-xs font-bold">Pending Shipment: 5</span>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
             <p className="text-sm font-medium text-gray-400 uppercase">Top Category</p>
             <p className="text-2xl font-bold text-brand-dark">Resin</p>
             <span className="text-gray-400 text-xs">45% of sales</span>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
             <p className="text-sm font-medium text-gray-400 uppercase">Market Events</p>
             <p className="text-2xl font-bold text-brand-dark">3</p>
             <span className="text-blue-500 text-xs font-bold">Next: Dec 10</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Sales Trend */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-bold mb-4 text-gray-700">Monthly Revenue</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MONTHLY_SALES}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#888888" />
                  <YAxis stroke="#888888" />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                  <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px' }} />
                  <Area type="monotone" dataKey="sales" stroke="#D4AF37" fillOpacity={1} fill="url(#colorSales)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category Distribution */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-bold mb-4 text-gray-700">Sales by Material</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={ANALYTICS_DATA}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {ANALYTICS_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          {/* Inventory/Stock Levels (Bar Chart) */}
          <div className="bg-white p-6 rounded-lg shadow-sm lg:col-span-2">
            <h3 className="text-lg font-bold mb-4 text-gray-700">Stock Levels by Category</h3>
            <div className="h-64">
               <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ANALYTICS_DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip cursor={{fill: '#f9f9f9'}} />
                  <Bar dataKey="value" fill="#1A1A1A" barSize={50} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;