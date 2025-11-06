// src/components/Services.jsx
import { useState } from "react";
import { FaWrench, FaFire } from "react-icons/fa6";
import { FaTint, FaShower, FaToilet, FaTools } from "react-icons/fa";

const Services = () => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      icon: FaTint,
      title: "Emergency Leak Repair",
      description:
        "Fast and reliable leak detection and repair services to prevent water damage and save you money.",
      features: [
        "Pipe Leak Repair",
        "Fixture Leaks",
        "Water Heater Leaks",
        "24/7 Emergency Response",
      ],
    },
    {
      icon: FaToilet,
      title: "Drain Cleaning",
      description:
        "Professional drain cleaning services to clear clogs and prevent future blockages.",
      features: [
        "Clog Removal",
        "Hydro Jetting",
        "Sewer Line Cleaning",
        "Preventive Maintenance",
      ],
    },
    {
      icon: FaWrench,
      title: "Pipe Repair & Replacement",
      description:
        "Expert pipe repair and replacement using modern techniques and materials.",
      features: [
        "Pipe Relining",
        "Pipe Bursting",
        "Copper & PEX Piping",
        "Whole House Repiping",
      ],
    },
    {
      icon: FaFire,
      title: "Water Heater Services",
      description:
        "Installation, repair, and maintenance of all types of water heaters.",
      features: [
        "Tank & Tankless Installation",
        "Water Heater Repair",
        "Maintenance Services",
        "Energy Efficient Options",
      ],
    },
    {
      icon: FaShower,
      title: "Bathroom Plumbing",
      description:
        "Complete bathroom plumbing services from fixtures to full remodels.",
      features: [
        "Fixture Installation",
        "Shower & Tub Install",
        "Vanity Plumbing",
        "Bathroom Remodels",
      ],
    },
    {
      icon: FaTools,
      title: "Kitchen Plumbing",
      description:
        "Professional kitchen plumbing services for sinks, dishwashers, and garbage disposals.",
      features: [
        "Sink Installation",
        "Dishwasher Hookup",
        "Garbage Disposal",
        "Gas Line Installation",
      ],
    },
  ];

  // Get the current active service
  const currentService = services[activeService];

  return (
    <section
      id="services"
      className="section-padding bg-gray-50 dark:bg-gray-900"
    >
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Our{" "}
            <span className="text-blue-600 dark:text-blue-400">Services</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive plumbing solutions for residential and commercial
            properties. We handle everything from emergency repairs to complete
            installations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Service List */}
          <div className="space-y-4">
            {services.map((service, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl cursor-pointer transition-all duration-300 ${
                  activeService === index
                    ? "bg-blue-600 text-white shadow-lg transform -translate-y-1"
                    : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:shadow-md border border-gray-200 dark:border-gray-700"
                }`}
                onClick={() => setActiveService(index)}
              >
                <div className="flex items-center gap-4">
                  <service.icon
                    className={`text-2xl ${
                      activeService === index
                        ? "text-white"
                        : "text-blue-600 dark:text-blue-400"
                    }`}
                  />
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                </div>
                {activeService === index && (
                  <p className="mt-3 opacity-90">{service.description}</p>
                )}
              </div>
            ))}
          </div>

          {/* Service Details */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-4 mb-6">
              <currentService.icon className="text-4xl text-blue-600 dark:text-blue-400" />
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                {currentService.title}
              </h3>
            </div>

            <p className="text-gray-600 dark:text-gray-300 text-lg mb-8">
              {currentService.description}
            </p>

            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Service Includes:
              </h4>
              {currentService.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                  <span className="text-gray-700 dark:text-gray-300">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            <button className="btn-primary mt-8">Schedule This Service</button>
          </div>
        </div>

        {/* Additional Services Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">✅</span>
            </div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Quality Guarantee
            </h4>
            <p className="text-gray-600 dark:text-gray-400">
              All work backed by our satisfaction guarantee
            </p>
          </div>

          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⏰</span>
            </div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Fast Response
            </h4>
            <p className="text-gray-600 dark:text-gray-400">
              Same-day service for most plumbing issues
            </p>
          </div>

          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💰</span>
            </div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Fair Pricing
            </h4>
            <p className="text-gray-600 dark:text-gray-400">
              Transparent pricing with no hidden fees
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
