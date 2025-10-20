import React from 'react';

function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto py-4 px-6">
        <div className="flex items-center justify-between">
          <div>
            <a href="/" className="text-2xl font-bold text-gray-900">
              ජීවිතයට Physics
            </a>
          </div>
          <nav>
            <ul className="flex space-x-6">
              <li>
                <a href="#results" className="text-gray-700 hover:text-blue-500">Results</a>
              </li>
              <li>
                <a href="#learnix-ai" className="text-gray-700 hover:text-blue-500">LearniX AI</a>
              </li>
               <li>
                <a href="#paper-centers" className="text-gray-700 hover:text-blue-500">Paper Centers</a>
              </li>
              <li>
                <a href="#about-teacher" className="text-gray-700 hover:text-blue-500">About Teacher</a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;