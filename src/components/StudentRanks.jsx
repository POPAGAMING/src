import React from 'react';

function StudentRanks() {
  return (
    <section id="student-ranks" className="py-12">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Student Ranks</h2>
        <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-2">Top 10 Ranks</h3>
        <p className="text-gray-700 text-lg mb-4">
          Select Exam Year to view top 10 Students Results. Showing Results for :
        </p>
        <ul className="flex space-x-4">
          <li>
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded">
              2025 GUESS PAPER 06
            </button>
          </li>
          <li>
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded">
              2025 A/L
            </button>
          </li>
          <li>
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded">
              2026 A/L
            </button>
          </li>
          <li>
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded">
              2027 A/L
            </button>
          </li>
        </ul>
        <div className="mt-6">
          <h4 className="text-xl font-bold text-gray-900 mb-2">Results Not Available Yet</h4>
          <p className="text-gray-700">
            The exam results for2025 A/L are not available at this time. Please check back later or select a different year.
          </p>
        </div>
      </div>
    </section>
  );
}

export default StudentRanks;