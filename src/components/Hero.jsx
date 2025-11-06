// src/components/Hero.jsx
import { useState, useEffect } from "react";
import { FaPhone, FaClock, FaCheckCircle, FaArrowRight } from "react-icons/fa";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentFeature, setCurrentFeature] = useState(0);

  useEffect(() => {
    setIsVisible(true);

    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: FaClock,
      title: "24/7 Emergency Service",
      description: "Available round the clock for urgent plumbing issues",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: FaCheckCircle,
      title: "Licensed & Insured",
      description: "Fully certified professionals you can trust",
      color: "from-green-500 to-green-600",
    },
    {
      icon: FaCheckCircle,
      title: "Same Day Service",
      description: "Quick response and efficient solutions",
      color: "from-purple-500 to-purple-600",
    },
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900 flex items-center justify-center overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Water droplet pattern */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-200 dark:bg-blue-800 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-blue-300 dark:bg-blue-700 rounded-full opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-blue-200 dark:bg-blue-800 rounded-full opacity-25 animate-pulse delay-500"></div>
        <div className="absolute bottom-40 right-10 w-12 h-12 bg-blue-300 dark:bg-blue-700 rounded-full opacity-40 animate-pulse delay-1500"></div>

        {/* Pipe-like lines */}
        <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-blue-200 dark:from-blue-800 to-transparent opacity-30"></div>
        <div className="absolute top-0 right-1/4 w-1 h-full bg-gradient-to-b from-blue-200 dark:from-blue-800 to-transparent opacity-30"></div>
      </div>

      <div className="relative z-10 container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Main Content */}
          <div
            className={`transition-all duration-1000 transform ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-10 opacity-0"
            }`}
          >
            <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <FaCheckCircle className="text-blue-600 dark:text-blue-400" />
              Trusted Plumbing Services Since 2008
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Professional{" "}
              <span className="text-blue-600 dark:text-blue-400">Plumbing</span>{" "}
              Solutions
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              24/7 Emergency Plumbing Services. Fast, reliable, and professional
              solutions for all your plumbing needs with guaranteed
              satisfaction.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  15+
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-sm">
                  Years Experience
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  2,500+
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-sm">
                  Happy Customers
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  24/7
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-sm">
                  Emergency Service
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="btn-primary text-lg flex items-center gap-2 justify-center group">
                <FaPhone className="text-sm" />
                Emergency Call: (555) 123-4567
                <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button className="btn-secondary text-lg group">
                Schedule Service
                <FaArrowRight className="inline ml-2 text-sm group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                Licensed & Insured
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                Free Estimates
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                Satisfaction Guaranteed
              </div>
            </div>
          </div>

          {/* Right Column - Interactive Features */}
          <div
            className={`transition-all duration-1000 transform delay-300 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0"
            }`}
          >
            {/* Main Feature Card */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-100 dark:border-gray-700">
              <div
                className={`bg-gradient-to-r ${features[currentFeature].color} text-white p-6 rounded-xl mb-6 transition-all duration-500`}
              >
                {/* <features[currentFeature].icon className="text-4xl mb-4" /> */}
                <h3 className="text-2xl font-bold mb-2">
                  {features[currentFeature].title}
                </h3>
                <p className="text-blue-100">
                  {features[currentFeature].description}
                </p>
              </div>

              {/* Feature Navigation */}
              <div className="flex justify-center gap-3 mb-6">
                {features.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentFeature(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      currentFeature === index
                        ? "bg-blue-600 dark:bg-blue-400 scale-125"
                        : "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500"
                    }`}
                  />
                ))}
              </div>

              {/* Emergency Contact Card */}
              <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <h4 className="text-lg font-bold text-red-800 dark:text-red-200">
                    Emergency Service
                  </h4>
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                </div>
                <p className="text-red-700 dark:text-red-300 mb-4">
                  Available 24/7 for urgent plumbing emergencies
                </p>
                <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                  (555) 123-4567
                </div>
              </div>

              {/* Service Areas */}
              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-xl">
                <h5 className="font-semibold text-gray-700 dark:text-gray-300 mb-2 text-center">
                  Serving All Areas
                </h5>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                    Downtown
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                    Westside
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                    North Hills
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                    Eastwood
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-blue-600 dark:border-blue-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-blue-600 dark:bg-blue-400 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
