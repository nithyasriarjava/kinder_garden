import React from 'react';

const About = () => {
  const staff = [
    {
      name: 'Dr. Sarah Wilson',
      position: 'Principal & Director',
      image: '👩🏻‍🏫',
      description: 'M.Ed in Early Childhood Education, 15+ years experience'
    },
    {
      name: 'Ms. Emily Johnson',
      position: 'Senior Teacher',
      image: '👩🏼‍🏫',
      description: 'B.Ed in Elementary Education, Child Psychology Specialist'
    },
    {
      name: 'Ms. Maria Garcia',
      position: 'Art & Music Teacher',
      image: '👩🏽‍🎨',
      description: 'Fine Arts Graduate, Creative Learning Expert'
    },
    {
      name: 'Mr. David Chen',
      position: 'Physical Education',
      image: '👨🏻‍🏫',
      description: 'Sports Science Degree, Child Fitness Specialist'
    },
    {
      name: 'Ms. Lisa Brown',
      position: 'Learning Support',
      image: '👩🏾‍🏫',
      description: 'Special Education Certified, Individual Learning Plans'
    },
    {
      name: 'Ms. Anna Taylor',
      position: 'Kindergarten Teacher',
      image: '👩🏻‍🏫',
      description: 'Early Childhood Development, Play-based Learning'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">About Little Stars</h1>
          <p className="text-xl text-gray-600">
            Dedicated to nurturing young minds and building strong foundations for lifelong learning
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-pastel-yellow to-yellow-100 shadow-lg card-hover">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
              <p className="text-gray-700">
                To provide a nurturing, safe, and stimulating environment where children can explore, learn, and grow into confident, creative, and caring individuals.
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-baby-blue to-blue-100 shadow-lg card-hover">
              <div className="text-5xl mb-4">👁️</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
              <p className="text-gray-700">
                To be the leading kindergarten that inspires a love for learning, fosters creativity, and prepares children for future academic success and personal growth.
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-soft-pink to-pink-100 shadow-lg card-hover">
              <div className="text-5xl mb-4">💎</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Values</h3>
              <p className="text-gray-700">
                Respect, kindness, creativity, curiosity, and inclusivity. We believe every child is unique and deserves personalized attention and care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Teaching Philosophy</h2>
            <p className="text-xl text-gray-600">Learning through play, exploration, and discovery</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">1</div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Play-Based Learning</h3>
                    <p className="text-gray-600">Children learn best through play. Our curriculum integrates fun activities with educational objectives.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">2</div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Individual Attention</h3>
                    <p className="text-gray-600">Small class sizes ensure each child receives personalized care and attention from our teachers.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">3</div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Holistic Development</h3>
                    <p className="text-gray-600">We focus on cognitive, social, emotional, and physical development for well-rounded growth.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">4</div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Parent Partnership</h3>
                    <p className="text-gray-600">We work closely with parents to ensure consistency between home and school learning.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-9xl animate-float">🎨</div>
              <p className="text-lg text-gray-600 mt-4">
                "Every child is an artist. The problem is how to remain an artist once we grow up." - Pablo Picasso
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Staff Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">Dedicated professionals committed to your child's success</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {staff.map((member, index) => (
              <div key={index} className="text-center p-6 rounded-2xl bg-gradient-to-br from-lavender to-purple-50 shadow-lg card-hover">
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                <p className="text-purple-600 font-semibold mb-3">{member.position}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-500 to-pink-500">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <p className="text-lg">Years of Excellence</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <p className="text-lg">Happy Students</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">25+</div>
              <p className="text-lg">Qualified Teachers</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <p className="text-lg">Parent Satisfaction</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;