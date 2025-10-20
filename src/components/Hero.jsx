import React from 'react';

function Hero() {
  return (
    <section className="bg-gray-100 py-12">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Anuradha Perera - ජීවිතයට Physics
        </h1>
        <p className="text-gray-700 text-lg mb-8">
          Advanced Level Physics Online Learning Platform Powered with LearniX AI System.
        </p>
        <a
          href="#learn-more"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Learn More
        </a>
      </div>
    </section>
  );
}

export default Hero;