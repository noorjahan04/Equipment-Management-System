import React from 'react';
import Navbar from '../components/Navbar';
import EquipmentTable from '../components/EquipmentTable';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Equipment Dashboard</h1>
          <p className="mt-2 text-gray-600">Manage and track your equipment maintenance</p>
        </div>
        <EquipmentTable />
      </div>
    </div>
  );
};

export default Dashboard;