import React from 'react';

const CountryCard = ({ country }) => {
  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-gray-100 hover:border-blue-500 h-full flex flex-col">
      <div className="relative w-full overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100" style={{ height: '200px' }}>
        <img 
          src={country.flags.svg} 
          alt={`${country.name.common} flag`} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-5 bg-gradient-to-b from-white to-gray-50 flex-1 flex items-center justify-center">
        <h2 className="text-lg font-bold text-gray-900 text-center line-clamp-2 group-hover:text-blue-600 transition-colors">
          {country.name.common}
        </h2>
      </div>
    </div>
  );
};

export default CountryCard;
