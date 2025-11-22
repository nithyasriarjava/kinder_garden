import React from 'react';

const Programs = () => {
  const programs = [
    {
      title: 'Pre-KG Program',
      age: '2-3 Years',
      icon: '🌱',
      color: 'from-pastel-yellow to-yellow-200',
      description: 'Foundation building program focusing on basic skills development and social interaction.',
      features: [
        'Sensory play activities',
        'Basic motor skills development',
        'Social interaction and sharing',
        'Simple vocabulary building',
        'Toilet training support',
        'Emotional regulation'
      ],
      schedule: 'Monday to Friday, 9:00 AM - 12:00 PM',
      ratio: '1:6 Teacher to Student Ratio'
    },
    {
      title: 'LKG Program',
      age: '3-4 Years',
      icon: '🌿',
      color: 'from-baby-blue to-blue-200',
      description: 'Language development and cognitive skill enhancement through structured learning.',
      features: [
        'Phonics and letter recognition',
        'Number concepts (1-20)',
        'Creative arts and crafts',
        'Story telling and listening',
        'Fine motor skill activities',
        'Group games and activities'
      ],
      schedule: 'Monday to Friday, 9:00 AM - 1:00 PM',
      ratio: '1:8 Teacher to Student Ratio'
    },
    {
      title: 'UKG Program',
      age: '4-5 Years',
      icon: '🌳',
      color: 'from-soft-pink to-pink-200',
      description: 'School readiness program with advanced learning concepts and independence building.',
      features: [
        'Reading and writing preparation',
        'Mathematical concepts (1-50)',
        'Science exploration activities',
        'Computer basics introduction',
        'Leadership and responsibility',
        'School readiness skills'
      ],
      schedule: 'Monday to Friday, 9:00 AM - 2:00 PM',
      ratio: '1:10 Teacher to Student Ratio'
    }
  ];

  const activities = [
    { name: 'Art & Craft', icon: '🎨', description: 'Creative expression through various art forms' },
    { name: 'Music & Dance', icon: '🎵', description: 'Rhythm, melody, and movement activities' },
    { name: 'Outdoor Play', icon: '⚽', description: 'Physical activities and sports in safe playground' },
    { name: 'Story Time', icon: '📚', description: 'Interactive storytelling and reading sessions' },
    { name: 'Science Fun', icon: '🔬', description: 'Simple experiments and nature exploration' },
    { name: 'Cooking Class', icon: '👨‍🍳', description: 'Basic cooking skills and healthy eating habits' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">Our Programs</h1>
          <p className="text-xl text-gray-600">
            Age-appropriate learning programs designed to nurture every child's unique potential
          </p>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-16">
            {programs.map((program, index) => (
              <div key={index} className={`rounded-3xl bg-gradient-to-br ${program.color} p-8 shadow-xl`}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="flex items-center mb-6">
                      <div className="text-6xl mr-4">{program.icon}</div>
                      <div>
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">{program.title}</h2>
                        <p className="text-xl font-semibold text-purple-600">{program.age}</p>
                      </div>
                    </div>
                    <p className="text-lg text-gray-700 mb-6">{program.description}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      <div className="bg-white bg-opacity-50 rounded-lg p-4">
                        <p className="font-semibold text-gray-800">Schedule</p>
                        <p className="text-gray-700">{program.schedule}</p>
                      </div>
                      <div className="bg-white bg-opacity-50 rounded-lg p-4">
                        <p className="font-semibold text-gray-800">Class Size</p>
                        <p className="text-gray-700">{program.ratio}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white bg-opacity-70 rounded-2xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Program Features</h3>
                    <ul className="space-y-3">
                      {program.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Special Activities</h2>
            <p className="text-xl text-gray-600">Enriching experiences that make learning fun and memorable</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map((activity, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg card-hover text-center">
                <div className="text-5xl mb-4">{activity.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{activity.name}</h3>
                <p className="text-gray-600">{activity.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Schedule */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Daily Schedule</h2>
            <p className="text-xl text-gray-600">A structured yet flexible routine that promotes learning and fun</p>
          </div>
          <div className="bg-gradient-to-br from-lavender to-purple-50 rounded-3xl p-8 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center p-4 bg-white rounded-lg shadow">
                  <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold">9:00</div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-gray-800">Morning Circle</h4>
                    <p className="text-gray-600">Welcome, songs, and daily planning</p>
                  </div>
                </div>
                <div className="flex items-center p-4 bg-white rounded-lg shadow">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center text-white font-bold">9:30</div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-gray-800">Learning Activities</h4>
                    <p className="text-gray-600">Structured learning and skill development</p>
                  </div>
                </div>
                <div className="flex items-center p-4 bg-white rounded-lg shadow">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold">10:30</div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-gray-800">Snack Time</h4>
                    <p className="text-gray-600">Healthy snacks and social interaction</p>
                  </div>
                </div>
                <div className="flex items-center p-4 bg-white rounded-lg shadow">
                  <div className="w-16 h-16 bg-gradient-to-r from-red-400 to-yellow-400 rounded-full flex items-center justify-center text-white font-bold">11:00</div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-gray-800">Outdoor Play</h4>
                    <p className="text-gray-600">Physical activities and fresh air</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center p-4 bg-white rounded-lg shadow">
                  <div className="w-16 h-16 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold">11:45</div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-gray-800">Creative Time</h4>
                    <p className="text-gray-600">Art, music, and creative expression</p>
                  </div>
                </div>
                <div className="flex items-center p-4 bg-white rounded-lg shadow">
                  <div className="w-16 h-16 bg-gradient-to-r from-teal-400 to-green-400 rounded-full flex items-center justify-center text-white font-bold">12:30</div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-gray-800">Lunch Time</h4>
                    <p className="text-gray-600">Nutritious meals and table manners</p>
                  </div>
                </div>
                <div className="flex items-center p-4 bg-white rounded-lg shadow">
                  <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-red-400 rounded-full flex items-center justify-center text-white font-bold">1:15</div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-gray-800">Story & Rest</h4>
                    <p className="text-gray-600">Quiet time with stories and relaxation</p>
                  </div>
                </div>
                <div className="flex items-center p-4 bg-white rounded-lg shadow">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full flex items-center justify-center text-white font-bold">2:00</div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-gray-800">Goodbye Circle</h4>
                    <p className="text-gray-600">Reflection and preparation for home</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-500 to-pink-500">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Enroll Your Child?</h2>
          <p className="text-xl mb-8">Join our nurturing community and give your child the best start in education</p>
          <a
            href="/admission"
            className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 inline-block"
          >
            Start Admission Process
          </a>
        </div>
      </section>
    </div>
  );
};

export default Programs;