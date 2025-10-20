import React from 'react';

function Gallery() {
  return (
    <section id="gallery" className="py-12">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Gallery</h2>
        <p className="text-gray-700 text-lg mb-4">A collection of our memorable moments and events ✨</p>
        <img
          src="https://ap.lk/_next/image?url=https%3A%2F%2Fcdn.ap.lk%2Fweb-data%2FMedia%2FGallery%2F470506883_122155059776340164_8541106958403537026_n.jpg&w=3840&q=80"
          alt="Gallery image"
          className="w-full rounded-lg shadow-md"
        />
      </div>
    </section>
  );
}

export default Gallery;