import React from 'react';

function Results() {
  return (
    <section id="results" className="py-12">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Results</h2>
        <p className="text-gray-700 text-lg mb-4">
          2023 ලංකාවේ වැඩිම Physics A සාමාර්ථ ගණනක් සහ 2022 ලංකාවේ වැඩිම Physics Revision A ගණනක් සහිත භෞතික විද්‍යා පන්තිය.
        </p>
        <img
          src="https://ap.lk/_next/image?url=%2Fui-assets%2Fimages%2Fap-results-banner.png&w=2048&q=75"
          alt="Results Banner"
          className="w-full rounded-lg shadow-md"
        />
      </div>
    </section>
  );
}

export default Results;