import React, { useState } from 'react';

const Admission = () => {
  const [formData, setFormData] = useState({
    childName: '',
    childAge: '',
    parentName: '',
    phone: '',
    email: '',
    address: '',
    program: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const admissionSteps = [
    {
      step: 1,
      title: 'Submit Application',
      description: 'Fill out the online admission form with required details',
      icon: '📝'
    },
    {
      step: 2,
      title: 'Document Verification',
      description: 'Submit necessary documents for verification',
      icon: '📋'
    },
    {
      step: 3,
      title: 'School Visit',
      description: 'Visit our campus and meet with our team',
      icon: '🏫'
    },
    {
      step: 4,
      title: 'Confirmation',
      description: 'Receive admission confirmation and welcome package',
      icon: '✅'
    }
  ];

  const requiredDocuments = [
    'Birth Certificate of the child',
    'Recent passport-size photographs (4 copies)',
    'Medical certificate and vaccination records',
    'Previous school records (if applicable)',
    'Parent/Guardian ID proof',
    'Address proof (utility bill/lease agreement)'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">Admission Process</h1>
          <p className="text-xl text-gray-600">
            Join our Little Stars family and give your child the best educational foundation
          </p>
        </div>
      </section>

      {/* Admission Steps */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">How to Apply</h2>
            <p className="text-xl text-gray-600">Simple steps to secure your child's admission</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {admissionSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    {step.step}
                  </div>
                  <div className="text-4xl">{step.icon}</div>
                  {index < admissionSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gray-300 transform -translate-y-1/2"></div>
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Form */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Online Admission Form</h2>
            <p className="text-xl text-gray-600">Fill out the form below to start the admission process</p>
          </div>
          
          <div className="bg-white rounded-3xl shadow-xl p-8">
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold text-green-600 mb-4">Application Submitted Successfully!</h3>
                <p className="text-gray-600">We will contact you within 2-3 business days.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Child's Full Name *
                    </label>
                    <input
                      type="text"
                      name="childName"
                      value={formData.childName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      placeholder="Enter child's full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Child's Age *
                    </label>
                    <select
                      name="childAge"
                      value={formData.childAge}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    >
                      <option value="">Select age</option>
                      <option value="2">2 Years</option>
                      <option value="3">3 Years</option>
                      <option value="4">4 Years</option>
                      <option value="5">5 Years</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Parent/Guardian Name *
                    </label>
                    <input
                      type="text"
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      placeholder="Enter parent/guardian name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      placeholder="Enter phone number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    placeholder="Enter email address"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Address *
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    placeholder="Enter complete address"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Preferred Program *
                  </label>
                  <select
                    name="program"
                    value={formData.program}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  >
                    <option value="">Select program</option>
                    <option value="pre-kg">Pre-KG (2-3 Years)</option>
                    <option value="lkg">LKG (3-4 Years)</option>
                    <option value="ukg">UKG (4-5 Years)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Additional Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    placeholder="Any special requirements or questions..."
                  ></textarea>
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-12 py-4 rounded-full text-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 shadow-lg"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Required Documents</h2>
              <p className="text-lg text-gray-600 mb-8">
                Please prepare the following documents for the admission process:
              </p>
              <ul className="space-y-4">
                {requiredDocuments.map((doc, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-bold mr-4 mt-0.5">
                      {index + 1}
                    </div>
                    <span className="text-gray-700">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-lavender to-purple-100 rounded-3xl p-8">
                <div className="text-8xl mb-6">📄</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Document Checklist</h3>
                <p className="text-gray-600 mb-6">
                  Having all documents ready will speed up your admission process
                </p>
                <button className="bg-purple-500 text-white px-6 py-3 rounded-full hover:bg-purple-600 transition-colors">
                  Download Checklist
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Fee Structure</h2>
            <p className="text-xl text-gray-600">Transparent and affordable pricing for quality education</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center card-hover">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Pre-KG</h3>
              <div className="text-4xl font-bold text-purple-600 mb-4">$200</div>
              <p className="text-gray-600 mb-6">per month</p>
              <ul className="text-left space-y-2 text-gray-600">
                <li>✓ 3 hours daily</li>
                <li>✓ Snacks included</li>
                <li>✓ Learning materials</li>
                <li>✓ Progress reports</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl p-8 shadow-lg text-center card-hover transform scale-105">
              <h3 className="text-2xl font-bold mb-4">LKG</h3>
              <div className="text-4xl font-bold mb-4">$250</div>
              <p className="mb-6">per month</p>
              <ul className="text-left space-y-2">
                <li>✓ 4 hours daily</li>
                <li>✓ Meals included</li>
                <li>✓ All materials</li>
                <li>✓ Extra activities</li>
                <li>✓ Parent meetings</li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center card-hover">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">UKG</h3>
              <div className="text-4xl font-bold text-purple-600 mb-4">$300</div>
              <p className="text-gray-600 mb-6">per month</p>
              <ul className="text-left space-y-2 text-gray-600">
                <li>✓ 5 hours daily</li>
                <li>✓ Full meals</li>
                <li>✓ All materials</li>
                <li>✓ Computer classes</li>
                <li>✓ School readiness</li>
              </ul>
            </div>
          </div>
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              * Registration fee: $50 (one-time) | Annual fee: $100
            </p>
            <p className="text-gray-600">
              Sibling discount: 10% | Early bird discount: 5%
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admission;