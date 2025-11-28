import React from 'react';

const Newsletter = () => {
  return (
    <div className="mt-20 mb-20 flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-3xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-2xl shadow-lg p-10 text-center">
        
        {/* Title */}
        <h1 className="md:text-4xl text-2xl font-bold text-gray-900 mb-4">
          Never Miss a Story
        </h1>
        
        {/* Subtitle */}
        <p className="md:text-lg text-gray-600 mb-8">
          Subscribe now to discover the latest stories, explore new ideas, and enjoy 
          exclusive updates delivered straight to you.
        </p>
        
        {/* Form */}
        <form className="flex flex-col sm:flex-row items-center gap-4">
          <input
            className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none text-gray-700"
            type="email"
            placeholder="Enter your Email ID"
            required
          />
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3 rounded-lg bg-primary text-white font-medium shadow-md hover:shadow-lg hover:bg-primary/90 transition duration-300"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
};

export default Newsletter;
