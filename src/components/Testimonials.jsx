// src/components/Testimonials.jsx
import { useState, useEffect } from "react";
import {
  FaStar,
  FaQuoteLeft,
  FaRegStar,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa6";

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "Downtown District",
      rating: 5,
      text: "Emergency plumbing service at 2 AM! The team arrived within 30 minutes and fixed our burst pipe. Professional, courteous, and reasonably priced. Highly recommended! We've used them for three different projects now.",
      service: "Emergency Pipe Repair",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29tYW4lMjBwb3J0cmFpdHxlbnwwfHwwfHx8MA%3D%3D&w=400&q=80",
      date: "2 weeks ago",
    },
    {
      id: 2,
      name: "Mike Chen",
      location: "Westside Suburbs",
      rating: 5,
      text: "Had our entire house repiped. The crew was clean, professional, and completed the job ahead of schedule. No mess left behind and the quality is exceptional. Worth every penny!",
      service: "Whole House Repiping",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWFuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&w=400&q=80",
      date: "1 month ago",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      location: "North Hills",
      rating: 5,
      text: "Outstanding drain cleaning service. They cleared a stubborn clog that other companies couldn't fix. Fair pricing and excellent customer service. Will definitely call them for all future plumbing needs!",
      service: "Drain Cleaning",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHdvbWFuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&w=400&q=80",
      date: "3 weeks ago",
    },
    {
      id: 4,
      name: "Robert Thompson",
      location: "Eastwood Area",
      rating: 5,
      text: "Installed a tankless water heater and updated all our fixtures. The difference is incredible! Professional installation and great advice on energy efficiency. Our utility bills have dropped significantly.",
      service: "Water Heater Installation",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fG1hbiUyMHBvcnRyYWl0fGVufDB8fDB8fHww&w=400&q=80",
      date: "2 months ago",
    },
    {
      id: 5,
      name: "Lisa Martinez",
      location: "South Park",
      rating: 5,
      text: "Bathroom remodel turned out better than we imagined! The team was creative, efficient, and kept us informed throughout the process. Our new bathroom is stunning and functional.",
      service: "Bathroom Remodel",
      image:
        "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHdvbWFuJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D&w=400&q=80",
      date: "3 months ago",
    },
  ];

  // Auto-advance testimonials
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length, isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
    setIsAutoPlaying(false);
  };

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index);
    setIsAutoPlaying(false);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) =>
      index < rating ? (
        <FaStar key={index} className="text-yellow-400 text-lg" />
      ) : (
        <FaRegStar key={index} className="text-yellow-400 text-lg opacity-50" />
      )
    );
  };

  return (
    <section
      id="testimonials"
      className="section-padding bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-900 dark:to-blue-900/30"
    >
      <div className="container-custom">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <FaQuoteLeft className="text-blue-600 dark:text-blue-400" />
            Customer Stories
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            What Our{" "}
            <span className="text-blue-600 dark:text-blue-400">Customers</span>{" "}
            Say
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Read genuine feedback from
            homeowners and businesses who've experienced our professional
            plumbing services firsthand.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Main Testimonial Carousel */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 md:p-12 relative mb-12 border border-gray-100 dark:border-gray-700">
            <FaQuoteLeft className="text-4xl text-blue-600 dark:text-blue-400 absolute top-8 left-8 opacity-20" />

            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-full w-12 h-12 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl z-10"
              aria-label="Previous testimonial"
            >
              <FaArrowLeft className="text-lg" />
            </button>

            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-full w-12 h-12 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl z-10"
              aria-label="Next testimonial"
            >
              <FaArrowRight className="text-lg" />
            </button>

            <div className="flex flex-col lg:flex-row items-center gap-8">
              {/* Customer Image */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <img
                    src={testimonials[currentTestimonial].image}
                    alt={testimonials[currentTestimonial].name}
                    className="w-32 h-32 lg:w-40 lg:h-40 rounded-2xl object-cover shadow-lg border-4 border-white dark:border-gray-700"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-blue-600 dark:bg-blue-500 text-white p-2 rounded-full shadow-lg">
                    <FaQuoteLeft className="text-sm" />
                  </div>
                </div>
              </div>

              {/* Testimonial Content */}
              <div className="flex-1 text-center lg:text-left">
                <div className="flex justify-center lg:justify-start gap-1 mb-4">
                  {renderStars(testimonials[currentTestimonial].rating)}
                </div>

                <blockquote className="text-2xl lg:text-3xl text-gray-700 dark:text-gray-200 italic mb-8 leading-relaxed">
                  "{testimonials[currentTestimonial].text}"
                </blockquote>

                <div className="border-t border-gray-200 dark:border-gray-600 pt-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                        {testimonials[currentTestimonial].name}
                      </h4>
                      <p className="text-blue-600 dark:text-blue-400 font-medium mb-1">
                        {testimonials[currentTestimonial].service}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                        <span>{testimonials[currentTestimonial].location}</span>
                        <span>•</span>
                        <span>{testimonials[currentTestimonial].date}</span>
                      </div>
                    </div>

                    {/* Service Badge */}
                    <div className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-4 py-2 rounded-full text-sm font-medium border border-green-200 dark:border-green-800">
                      Project Completed ✓
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial Navigation Dots */}
          <div className="flex justify-center gap-3 mb-12">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentTestimonial === index
                    ? "bg-blue-600 dark:bg-blue-400 scale-125"
                    : "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Additional Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {testimonials
              .filter((_, idx) => idx !== currentTestimonial)
              .slice(0, 3)
              .map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex gap-1 mb-3">
                    {renderStars(testimonial.rating)}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-4">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <h5 className="text-sm font-semibold text-gray-900 dark:text-white">
                        {testimonial.name}
                      </h5>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {testimonial.service}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
          </div>

          {/* Stats Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  4.9/5
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-sm">
                  Average Rating
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  98%
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-sm">
                  Satisfaction Rate
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  2,500+
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-sm">
                  Happy Customers
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  24/7
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-sm">
                  Support Available
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center mt-12">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Join Our Happy Customers
              </h3>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Experience the same exceptional service that our customers are
                raving about. Get started with a free consultation today!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
                  Get Free Quote
                </button>
                <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold py-3 px-8 rounded-lg transition-all duration-300">
                  Read More Reviews
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
