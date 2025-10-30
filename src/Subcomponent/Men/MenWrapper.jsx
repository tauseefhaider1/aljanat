// Subcomponent/Men/MenWrapper.jsx
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const MenWrapper = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
    

      {/* 🔹 Sub-Routes (Ethnic, Coats, etc.) Render Here */}
      <div className="mt-4">
        <Outlet />
      </div>
    </div>
  );
};

export default MenWrapper;