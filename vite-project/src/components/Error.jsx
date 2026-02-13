import React from 'react';

const Error = ({ message }) => {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="text-red-500 text-xl font-bold">
        {message || 'An unexpected error occurred.'}
      </div>
    </div>
  );
};

export default Error;
