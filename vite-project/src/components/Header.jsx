import React from 'react';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 shadow-xl sticky top-0 z-50">
      <div className="px-8 py-6">
        <h1 className="text-4xl font-bold text-white flex items-center gap-3">
          <span className="text-5xl drop-shadow-lg">🌍</span>
          <span className="drop-shadow-md">Country Explorer</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;
