import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Loading from '../components/Loading';
import Error from '../components/Error';

const CountryDetails = () => {
  const { name } = useParams();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountry = async () => {
      try {
        const response = await axios.get(`https://restcountries.com/v3.1/name/${name}?fields=name,flags,capital,population,region,subregion,languages,currencies`);
        setCountry(response.data[0]);
        setLoading(false);
      } catch (err) {
        setError('Error fetching data. Please try again later.');
        setLoading(false);
      }
    };
    fetchCountry();
  }, [name]);

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;

  return (
    <div className="container mx-auto px-4 py-8">
      {country && (
        <div className="bg-white dark:bg-gray-700 rounded-lg shadow-lg p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-8">
            <img 
              src={country.flags.svg} 
              alt={`${country.name.common} flag`} 
              className="w-full md:w-1/2 lg:w-1/3 rounded-lg shadow-md object-cover" 
            />
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 dark:text-white">{country.name.common}</h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 dark:text-gray-200">
                <div className="space-y-3">
                  <p><span className="font-semibold">Capital:</span> {country.capital}</p>
                  <p><span className="font-semibold">Population:</span> {country.population.toLocaleString()}</p>
                  <p><span className="font-semibold">Region:</span> {country.region}</p>
                </div>
                <div className="space-y-3">
                  <p><span className="font-semibold">Subregion:</span> {country.subregion}</p>
                  <p><span className="font-semibold">Languages:</span> {Object.values(country.languages).join(', ')}</p>
                  <p><span className="font-semibold">Currencies:</span> {Object.values(country.currencies).map(c => c.name).join(', ')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CountryDetails;
