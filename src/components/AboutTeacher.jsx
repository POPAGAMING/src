import React from 'react';

function AboutTeacher() {
  return (
    <section id="about-teacher" className="py-12 bg-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">ගුරුවරයා පිළිබඳව</h2>
        <div className="md:flex">
          <div className="md:w-1/2">
            <img
              src="https://ap.lk/land-assets/_next/static/media/AnuradhaPerera.f642c340.png"
              alt="Mr.Anuradha Perera"
              className="w-full rounded-lg shadow-md mb-4"
            />
          </div>
          <div className="md:w-1/2 md:ml-6">
            <p className="text-gray-700 text-lg mb-4">
              2016 වසරේදී ගණිත අන්ශයෙන් උසස් පෙල විභාගයට පෙනී සිටින ඔහු දිවයිනේ ඉහලම ප්‍රතිඵලයක් වාර්ථා කරමින් මොරටුව විශ්වවිද්‍යාලයේ ඉන්ජිනේරු පීඨය සදහා වරම් ලබන අතර මේ වන විට එහි අවසන් වසර සිසුවෙකු ලෙස උපාධිය සම්පූර්ණ කරමින් සිටී. 2016 සැප්තැම්බර් සිට මේ වන විට පුරා වසර 5ක් උපකාරක පන්ති ක්ෂේත්‍රයේ දරුවන් අතර මෙතරම් ප්‍රචලිත වීමට ප්‍රධානතම හේතුව වන්නේ ඕනෑම මට්ටමක දරුවෙක ඉහලම ප්‍රතිඵලයක් වෙත රැගෙන යාමට ඔහු දක්වන විශේෂ දක්ෂතාවය බව කාටත් නොරහසකි.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutTeacher;