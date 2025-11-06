// src/components/Contact.jsx
import { useState } from "react";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
  FaWhatsapp,
  FaCheckCircle,
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    urgency: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after success
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        urgency: "",
        message: "",
      });
      setIsSubmitted(false);
    }, 5000);
  };

  const serviceAreas = [
    "Downtown District",
    "Westside Suburbs",
    "North Hills",
    "Eastwood Area",
    "South Park",
    "Riverbend",
    "Mountain View",
    "Lakefront",
    "University District",
    "Historic Quarter",
    "Business Park",
    "Industrial Zone",
  ];

  const serviceTypes = [
    "Emergency Repair",
    "Drain Cleaning",
    "Water Heater Service",
    "Pipe Repair/Replacement",
    "Bathroom Plumbing",
    "Kitchen Plumbing",
    "Fixture Installation",
    "Gas Line Services",
    "Sewer Line Repair",
    "Water Treatment",
    "Other Service",
  ];

  const urgencyLevels = [
    {
      value: "emergency",
      label: "Emergency - Need help now!",
      color: "text-red-600",
    },
    {
      value: "urgent",
      label: "Urgent - Within 24 hours",
      color: "text-orange-600",
    },
    { value: "soon", label: "Soon - This week", color: "text-yellow-600" },
    {
      value: "planning",
      label: "Planning - Future project",
      color: "text-green-600",
    },
  ];

  const contactMethods = [
    {
      icon: FaPhone,
      title: "Emergency Hotline",
      description: "Available 24/7 for urgent plumbing issues",
      details: "(555) 123-4567",
      action: "tel:5551234567",
      color: "from-red-500 to-red-600",
      badge: "24/7",
    },
    {
      icon: FaWhatsapp,
      title: "WhatsApp",
      description: "Quick questions and photo sharing",
      details: "(555) 123-4567",
      action: "https://wa.me/15551234567",
      color: "from-green-500 to-green-600",
      badge: "Fast Response",
    },
    {
      icon: FaEnvelope,
      title: "Email",
      description: "Detailed inquiries and project quotes",
      details: "service@proplumbing.com",
      action: "mailto:service@proplumbing.com",
      color: "from-blue-500 to-blue-600",
      badge: "24h Response",
    },
  ];

  const businessHours = [
    { day: "Monday - Friday", hours: "7:00 AM - 9:00 PM" },
    { day: "Saturday", hours: "8:00 AM - 8:00 PM" },
    { day: "Sunday", hours: "8:00 AM - 6:00 PM" },
    { day: "Emergency Service", hours: "24/7 Available", emergency: true },
  ];

  return (
    <section id="contact" className="section-padding bg-white dark:bg-gray-900">
      <div className="container-custom">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <FaPaperPlane className="text-blue-600 dark:text-blue-400" />
            Get In Touch
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Contact{" "}
            <span className="text-blue-600 dark:text-blue-400">
              ProPlumbing
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Ready to solve your plumbing problems? We're here to help 24/7.
            Choose the contact method that works best for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column - Contact Methods & Info */}
          <div className="lg:col-span-1 space-y-8">
            {/* Emergency Contact Card */}
            <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-6 text-white text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                <h3 className="text-xl font-bold">Emergency Service</h3>
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              </div>
              <p className="text-red-100 mb-4">
                Available 24/7 for urgent plumbing emergencies
              </p>
              <div className="text-2xl font-bold mb-4">(555) 123-4567</div>
              <button className="w-full bg-white text-red-600 hover:bg-red-50 font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105">
                Call Now
              </button>
            </div>

            {/* Contact Methods */}
            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <a
                  key={index}
                  href={method.action}
                  className="block bg-gray-50 dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 hover:shadow-lg group"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`bg-gradient-to-r ${method.color} text-white w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <method.icon className="text-xl" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {method.title}
                        </h4>
                        <span className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs px-2 py-1 rounded-full">
                          {method.badge}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                        {method.description}
                      </p>
                      <p className="text-blue-600 dark:text-blue-400 font-medium text-sm">
                        {method.details}
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Business Hours */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <FaClock className="text-blue-600 dark:text-blue-400" />
                Business Hours
              </h4>
              <div className="space-y-3">
                {businessHours.map((schedule, index) => (
                  <div
                    key={index}
                    className={`flex justify-between items-center p-3 rounded-lg ${
                      schedule.emergency
                        ? "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
                        : "bg-gray-50 dark:bg-gray-700"
                    }`}
                  >
                    <span
                      className={`text-sm font-medium ${
                        schedule.emergency
                          ? "text-red-700 dark:text-red-300"
                          : "text-gray-700 dark:text-gray-300"
                      }`}
                    >
                      {schedule.day}
                    </span>
                    <span
                      className={`text-sm ${
                        schedule.emergency
                          ? "text-red-600 dark:text-red-400 font-bold"
                          : "text-gray-600 dark:text-gray-400"
                      }`}
                    >
                      {schedule.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Service Areas */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <FaMapMarkerAlt className="text-blue-600 dark:text-blue-400" />
                Service Areas
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {serviceAreas.map((area, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                    <span className="text-gray-600 dark:text-gray-400 text-sm">
                      {area}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-xs mt-4">
                * Additional travel fees may apply for areas outside our primary
                service zone
              </p>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
              {/* Success Message */}
              {isSubmitted && (
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6 mb-6">
                  <div className="flex items-center gap-3">
                    <FaCheckCircle className="text-green-500 text-xl" />
                    <div>
                      <h4 className="font-semibold text-green-800 dark:text-green-300">
                        Message Sent Successfully!
                      </h4>
                      <p className="text-green-700 dark:text-green-400 text-sm">
                        We'll contact you within 30 minutes. For emergencies,
                        call (555) 123-4567.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Send Us a Message
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Fill out the form below and we'll get back to you as soon as
                possible. All fields are required for accurate service
                assessment.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                      Service Needed *
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="">Select a service</option>
                      {serviceTypes.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="urgency"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    How urgent is your need? *
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {urgencyLevels.map((level, index) => (
                      <label
                        key={index}
                        className="flex items-center gap-2 p-3 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                      >
                        <input
                          type="radio"
                          name="urgency"
                          value={level.value}
                          checked={formData.urgency === level.value}
                          onChange={handleChange}
                          required
                          className="text-blue-600 focus:ring-blue-500"
                        />
                        <span className={`text-sm font-medium ${level.color}`}>
                          {level.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Describe Your Plumbing Issue *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                    placeholder="Please describe your plumbing issue in detail. Include information about when it started, what you've tried, and any specific concerns..."
                  ></textarea>
                  <p className="text-gray-500 dark:text-gray-400 text-xs mt-2">
                    The more details you provide, the better we can prepare for
                    your service.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 btn-primary flex items-center gap-2 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <FaPaperPlane className="text-sm" />
                        Send Message
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    className="flex-1 btn-secondary flex items-center gap-2 justify-center"
                    onClick={() => window.open("tel:5551234567", "_self")}
                  >
                    <FaPhone className="text-sm" />
                    Emergency Call
                  </button>
                </div>

                <p className="text-gray-500 dark:text-gray-400 text-xs text-center">
                  By submitting this form, you agree to our privacy policy and
                  consent to be contacted by ProPlumbing.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
