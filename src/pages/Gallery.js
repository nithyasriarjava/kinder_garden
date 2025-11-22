import React, { useState } from 'react';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'classroom', name: 'Classroom' },
    { id: 'activities', name: 'Activities' },
    { id: 'playground', name: 'Playground' },
    { id: 'events', name: 'Events' }
  ];

  const photos = [
    { id: 1, category: 'classroom', title: 'Reading Corner', emoji: '📚', description: 'Cozy reading space for story time' },
    { id: 2, category: 'activities', title: 'Art Class', emoji: '🎨', description: 'Creative art and craft activities' },
    { id: 3, category: 'playground', title: 'Outdoor Fun', emoji: '🏃‍♂️', description: 'Safe playground equipment' },
    { id: 4, category: 'classroom', title: 'Learning Center', emoji: '🧮', description: 'Interactive learning stations' },
    { id: 5, category: 'events', title: 'Annual Day', emoji: '🎭', description: 'Special celebration events' },
    { id: 6, category: 'activities', title: 'Music Time', emoji: '🎵', description: 'Musical instruments and singing' },
    { id: 7, category: 'playground', title: 'Garden Area', emoji: '🌱', description: 'Nature exploration space' },
    { id: 8, category: 'classroom', title: 'Science Corner', emoji: '🔬', description: 'Hands-on science experiments' },
    { id: 9, category: 'activities', title: 'Cooking Class', emoji: '👨‍🍳', description: 'Learning through cooking' },
    { id: 10, category: 'events', title: 'Sports Day', emoji: '🏆', description: 'Fun sports competitions' },
    { id: 11, category: 'classroom', title: 'Computer Lab', emoji: '💻', description: 'Technology learning space' },
    { id: 12, category: 'playground', title: 'Swing Set', emoji: '🎠', description: 'Safe swings for all ages' }
  ];

  const filteredPhotos = selectedCategory === 'all' 
    ? photos 
    : photos.filter(photo => photo.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">Our Gallery</h1>
          <p className="text-xl text-gray-600">
            Take a peek into our vibrant learning environment and happy moments
          </p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-8 px-4 bg-white border-b">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPhotos.map((photo) => (
              <div
                key={photo.id}
                className="group relative bg-white rounded-2xl shadow-lg overflow-hidden card-hover cursor-pointer"
              >
                <div className="aspect-square bg-gradient-to-br from-pastel-yellow via-baby-blue to-soft-pink flex items-center justify-center">
                  <div className="text-8xl group-hover:scale-110 transition-transform duration-300">
                    {photo.emoji}
                  </div>
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                  <div className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4">
                    <h3 className="text-xl font-bold mb-2">{photo.title}</h3>
                    <p className="text-sm">{photo.description}</p>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-1">{photo.title}</h3>
                  <p className="text-sm text-gray-600">{photo.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Take a Virtual Tour</h2>
            <p className="text-xl text-gray-600">Explore our facilities from the comfort of your home</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-lavender to-purple-100 rounded-2xl p-8 text-center card-hover">
              <div className="text-6xl mb-4">🏫</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">School Building</h3>
              <p className="text-gray-600 mb-6">Modern, safe, and child-friendly architecture designed for optimal learning</p>
              <button className="bg-purple-500 text-white px-6 py-3 rounded-full hover:bg-purple-600 transition-colors">
                View 360° Tour
              </button>
            </div>
            <div className="bg-gradient-to-br from-mint-green to-green-100 rounded-2xl p-8 text-center card-hover">
              <div className="text-6xl mb-4">🌳</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Outdoor Spaces</h3>
              <p className="text-gray-600 mb-6">Spacious playgrounds, gardens, and outdoor learning areas for active play</p>
              <button className="bg-green-500 text-white px-6 py-3 rounded-full hover:bg-green-600 transition-colors">
                Explore Outdoors
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Highlights */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Facilities</h2>
            <p className="text-xl text-gray-600">State-of-the-art amenities for comprehensive child development</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center card-hover">
              <div className="text-5xl mb-4">🏥</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Medical Room</h3>
              <p className="text-gray-600 text-sm">On-site medical facility with trained nurse</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center card-hover">
              <div className="text-5xl mb-4">🍽️</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Cafeteria</h3>
              <p className="text-gray-600 text-sm">Nutritious meals prepared with care</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center card-hover">
              <div className="text-5xl mb-4">📚</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Library</h3>
              <p className="text-gray-600 text-sm">Age-appropriate books and reading materials</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center card-hover">
              <div className="text-5xl mb-4">🚌</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Transport</h3>
              <p className="text-gray-600 text-sm">Safe and reliable school bus service</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-500 to-pink-500">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Want to See More?</h2>
          <p className="text-xl mb-8">Schedule a visit to experience our facilities in person</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105"
            >
              Schedule Visit
            </a>
            <a
              href="/admission"
              className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-purple-600 transition-all transform hover:scale-105"
            >
              Apply Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;