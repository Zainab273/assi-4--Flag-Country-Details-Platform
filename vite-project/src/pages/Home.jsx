import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CountryCard from '../components/CountryCard';
import Loading from '../components/Loading';
import Error from '../components/Error';
import { Link } from 'react-router-dom';

const Home = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [countriesPerPage] = useState(30);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await axios.get('https://restcountries.com/v3.1/all?fields=name,flags,cca3');
        setCountries(response.data);
        setLoading(false);
      } catch (err) {
        setError('Error fetching data. Please try again later.');
        setLoading(false);
      }
    };
    fetchCountries();
  }, []);

  const filteredCountries = countries.filter((country) =>
    country.name.common.toLowerCase().includes(search.toLowerCase())
  );

  const indexOfLastCountry = currentPage * countriesPerPage;
  const indexOfFirstCountry = indexOfLastCountry - countriesPerPage;
  const currentCountries = filteredCountries.slice(
    indexOfFirstCountry,
    indexOfLastCountry
  );

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;

  return (
    <div className="px-8 py-12">
      <div className="mb-12">
        <div className="relative">
          <input
            type="text"
            placeholder="Search for a country..."
            className="w-full pl-14 pr-6 py-5 text-lg text-gray-900 placeholder-gray-400 bg-white border-2 border-gray-200 rounded-2xl shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all hover:border-gray-300"
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="absolute left-5 top-1/2 transform -translate-y-1/2 text-3xl">🔍</span>
        </div>
      </div>
      <div className="flex flex-wrap justify-start" style={{ marginLeft: '-12px', marginRight: '-12px' }}>
        {currentCountries.map((country) => (
          <div key={country.cca3} style={{ width: 'calc(20% - 24px)', margin: '12px' }}>
            <Link to={`/country/${country.name.common}`}>
              <CountryCard country={country} />
            </Link>
          </div>
        ))}
      </div>
      {filteredCountries.length > countriesPerPage && (
        <div className="flex flex-wrap justify-center gap-3 mt-16">
          {Array.from({ length: Math.ceil(filteredCountries.length / countriesPerPage) }).map((_, index) => (
            <button
              key={index}
              onClick={() => paginate(index + 1)}
              className={`min-w-[44px] px-5 py-3 rounded-xl font-semibold transition-all ${
                currentPage === index + 1 
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-105' 
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:bg-blue-50 hover:border-blue-400 shadow-md'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
