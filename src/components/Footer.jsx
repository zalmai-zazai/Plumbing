// src/components/Footer.jsx
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Our Work", href: "#gallery" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const services = [
    "Emergency Plumbing",
    "Drain Cleaning",
    "Pipe Repair",
    "Water Heaters",
    "Bathroom Plumbing",
    "Kitchen Plumbing",
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-white mb-4">
              Pro<span className="text-primary-400">Plumbing</span>
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Your trusted partner for all plumbing needs. Professional,
              reliable, and available 24/7 for emergency services throughout the
              metro area.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-primary-600 hover:bg-primary-700 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300"
              >
                <FaFacebook className="text-white" />
              </a>
              <a
                href="#"
                className="bg-primary-600 hover:bg-primary-700 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300"
              >
                <FaTwitter className="text-white" />
              </a>
              <a
                href="#"
                className="bg-primary-600 hover:bg-primary-700 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300"
              >
                <FaInstagram className="text-white" />
              </a>
              <a
                href="#"
                className="bg-primary-600 hover:bg-primary-700 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300"
              >
                <FaLinkedin className="text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href="#services"
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">
              Contact Info
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FaPhone className="text-primary-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 font-medium">Emergency Hotline</p>
                  <p className="text-primary-400">(555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FaEnvelope className="text-primary-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 font-medium">Email</p>
                  <p className="text-primary-400">service@proplumbing.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 font-medium">Service Area</p>
                  <p className="text-primary-400">Metro Area & Surrounding</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} ProPlumbing Services. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a
                href="#"
                className="text-gray-400 hover:text-primary-400 transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary-400 transition-colors duration-300"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary-400 transition-colors duration-300"
              >
                License Info
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
