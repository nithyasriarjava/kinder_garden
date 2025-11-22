import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const features = [
    {
      icon: '🛡️',
      title: 'Safe Environment',
      description: 'Secure and child-friendly facilities with 24/7 supervision'
    },
    {
      icon: '👩‍🏫',
      title: 'Trained Teachers',
      description: 'Qualified educators passionate about early childhood development'
    },
    {
      icon: '🎨',
      title: 'Fun Activities',
      description: 'Creative learning through play, art, music, and interactive games'
    },
    {
      icon: '📚',
      title: 'Smart Classroom',
      description: 'Modern learning tools and technology-enhanced education'
    }
  ];

  const programs = [
    {
      title: 'Pre-KG',
      age: '2-3 Years',
      description: 'Foundation building with basic skills and social interaction',
      color: 'from-pastel-yellow to-yellow-200'
    },
    {
      title: 'LKG',
      age: '3-4 Years',
      description: 'Language development and cognitive skill enhancement',
      color: 'from-baby-blue to-blue-200'
    },
    {
      title: 'UKG',
      age: '4-5 Years',
      description: 'School readiness with advanced learning concepts',
      color: 'from-soft-pink to-pink-200'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      text: 'My daughter loves coming to Little Stars every day. The teachers are amazing!',
      rating: 5
    },
    {
      name: 'Michael Chen',
      text: 'Excellent facilities and caring staff. Highly recommend this kindergarten.',
      rating: 5
    },
    {
      name: 'Emily Davis',
      text: 'The best decision we made for our child\'s early education journey.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-float mb-8">
            <div className="text-8xl mb-4">🌟</div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            Welcome to <span className="text-purple-600">Little Stars</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Where every child shines bright! Nurturing young minds with love, care, and quality education.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/admission"
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 shadow-lg"
            >
              Enroll Your Child
            </Link>
            <Link
              to="/programs"
              className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-50 transition-all transform hover:scale-105 shadow-lg border-2 border-purple-200"
            >
              View Programs
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose Little Stars?</h2>
            <p className="text-xl text-gray-600">We provide the best environment for your child's growth and development</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-2xl bg-gradient-to-br from-white to-gray-50 shadow-lg card-hover">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Programs</h2>
            <p className="text-xl text-gray-600">Age-appropriate learning programs designed for every stage</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div key={index} className={`p-8 rounded-2xl bg-gradient-to-br ${program.color} shadow-lg card-hover`}>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{program.title}</h3>
                <p className="text-lg font-semibold text-purple-600 mb-4">{program.age}</p>
                <p className="text-gray-700 mb-6">{program.description}</p>
                <Link
                  to="/programs"
                  className="inline-block bg-white text-purple-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-50 transition-colors"
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">What Parents Say</h2>
            <p className="text-xl text-gray-600">Hear from our happy families</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="p-6 rounded-2xl bg-gradient-to-br from-lavender to-purple-50 shadow-lg card-hover">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">⭐</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-gray-800">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-500 to-pink-500">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Join Our Family?</h2>
          <p className="text-xl mb-8">Give your child the best start in their educational journey</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105"
            >
              Contact Us
            </Link>
            <Link
              to="/gallery"
              className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-purple-600 transition-all transform hover:scale-105"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;