import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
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
    console.log('Contact form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: '📍',
      title: 'Address',
      details: ['123 Education Street', 'Sunshine City, SC 12345', 'United States'],
      color: 'from-red-400 to-pink-400'
    },
    {
      icon: '📞',
      title: 'Phone',
      details: ['+1 (555) 123-4567', '+1 (555) 123-4568', 'Mon-Fri: 8AM-5PM'],
      color: 'from-blue-400 to-cyan-400'
    },
    {
      icon: '✉️',
      title: 'Email',
      details: ['info@littlestars.edu', 'admissions@littlestars.edu', 'principal@littlestars.edu'],
      color: 'from-green-400 to-emerald-400'
    },
    {
      icon: '🕒',
      title: 'Hours',
      details: ['Monday - Friday: 7:30 AM - 6:00 PM', 'Saturday: 9:00 AM - 2:00 PM', 'Sunday: Closed'],
      color: 'from-purple-400 to-indigo-400'
    }
  ];

  const analytics = [
    { label: 'Monthly Visitors', value: '2,847', icon: '👥', color: 'from-blue-500 to-cyan-500' },
    { label: 'Enrollment Inquiries', value: '156', icon: '📝', color: 'from-green-500 to-emerald-500' },
    { label: 'Parent Satisfaction', value: '98%', icon: '⭐', color: 'from-yellow-500 to-orange-500' },
    { label: 'Active Students', value: '324', icon: '🎓', color: 'from-purple-500 to-pink-500' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">Contact Us</h1>
          <p className="text-xl text-gray-600">
            Get in touch with us for any questions or to schedule a visit
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600">We're here to help and answer any questions you might have</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="text-center p-6 rounded-2xl bg-white shadow-lg card-hover border border-gray-100">
                <div className={`w-16 h-16 bg-gradient-to-r ${info.color} rounded-full flex items-center justify-center text-2xl mx-auto mb-4`}>
                  {info.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{info.title}</h3>
                <div className="space-y-2">
                  {info.details.map((detail, detailIndex) => (
                    <p key={detailIndex} className="text-gray-600 text-sm">{detail}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-8">Send us a Message</h2>
              <div className="bg-white rounded-2xl shadow-xl p-8">
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <div className="text-5xl mb-4">✅</div>
                    <h3 className="text-xl font-bold text-green-600 mb-2">Message Sent Successfully!</h3>
                    <p className="text-gray-600">We'll get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                          placeholder="Your phone number"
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
                        placeholder="Your email address"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Subject *
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      >
                        <option value="">Select a subject</option>
                        <option value="admission">Admission Inquiry</option>
                        <option value="programs">Program Information</option>
                        <option value="visit">Schedule a Visit</option>
                        <option value="fees">Fee Information</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="5"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                        placeholder="Your message..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-lg text-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 shadow-lg"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Map and Additional Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Find Us</h2>
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                  {/* Google Map Placeholder */}
                  <div className="h-64 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl mb-2">🗺️</div>
                      <p className="text-gray-600">Interactive Map</p>
                      <p className="text-sm text-gray-500">123 Education Street, Sunshine City</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Directions</h3>
                    <p className="text-gray-600 text-sm mb-4">
                      Located in the heart of Sunshine City, easily accessible by public transport and with ample parking available.
                    </p>
                    <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm">
                      Get Directions
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Quick Contact</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3">
                      📞
                    </div>
                    <span>Call us at +1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3">
                      💬
                    </div>
                    <span>WhatsApp: +1 (555) 123-4568</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3">
                      ✉️
                    </div>
                    <span>info@littlestars.edu</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Data Analytics Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">School Analytics</h2>
            <p className="text-xl text-gray-600">Real-time insights into our school community</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {analytics.map((stat, index) => (
              <div key={index} className="text-center p-6 rounded-2xl bg-white shadow-lg card-hover border border-gray-100">
                <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-full flex items-center justify-center text-2xl mx-auto mb-4`}>
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-800 mb-2">{stat.value}</div>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
          
          {/* Parent Activity Tracking Visual */}
          <div className="mt-16 bg-gradient-to-br from-lavender to-purple-50 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">Parent Engagement Overview</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                  📊
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Event Participation</h4>
                <div className="text-2xl font-bold text-green-600">85%</div>
                <p className="text-gray-600 text-sm">Average attendance at school events</p>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                  💬
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Communication</h4>
                <div className="text-2xl font-bold text-blue-600">92%</div>
                <p className="text-gray-600 text-sm">Parent-teacher interaction rate</p>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                  📱
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">App Usage</h4>
                <div className="text-2xl font-bold text-purple-600">78%</div>
                <p className="text-gray-600 text-sm">Daily app engagement by parents</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Quick answers to common questions</p>
          </div>
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-bold text-gray-800 mb-2">What are your school hours?</h3>
              <p className="text-gray-600">Our school operates Monday to Friday from 7:30 AM to 6:00 PM, with different program timings based on age groups.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-bold text-gray-800 mb-2">Do you provide meals?</h3>
              <p className="text-gray-600">Yes, we provide nutritious snacks and meals prepared by our certified kitchen staff, following strict hygiene standards.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-bold text-gray-800 mb-2">What is your teacher-to-student ratio?</h3>
              <p className="text-gray-600">We maintain low ratios: 1:6 for Pre-KG, 1:8 for LKG, and 1:10 for UKG to ensure personalized attention.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-bold text-gray-800 mb-2">Do you offer transportation?</h3>
              <p className="text-gray-600">Yes, we provide safe and reliable bus transportation with trained drivers and attendants for various routes.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;