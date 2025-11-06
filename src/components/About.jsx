// src/components/About.jsx
import { useState } from "react";
import {
  FaAward,
  FaUsers,
  FaShieldAlt,
  FaClock,
  FaCheckCircle,
  FaHandshake,
  FaTools,
  FaHeart,
} from "react-icons/fa";

const About = () => {
  const [activeTab, setActiveTab] = useState("story");

  const stats = [
    {
      icon: FaAward,
      number: "15+",
      label: "Years Experience",
      description: "Serving the community since 2008",
    },
    {
      icon: FaUsers,
      number: "2,500+",
      label: "Happy Customers",
      description: "Satisfied homeowners & businesses",
    },
    {
      icon: FaCheckCircle,
      number: "5,000+",
      label: "Projects Completed",
      description: "Successful plumbing solutions",
    },
    {
      icon: FaShieldAlt,
      number: "24/7",
      label: "Emergency Service",
      description: "Always here when you need us",
    },
  ];

  const team = [
    {
      name: "John Smith",
      role: "Master Plumber & Founder",
      experience: "20+ years",
      specialty: "Commercial Plumbing, Pipe Systems",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGx1bWJlcnxlbnwwfHwwfHx8MA%3D%3D&w=400&q=80",
      certifications: ["Master Plumber", "Backflow Prevention", "Gas Fitting"],
      quote:
        "Quality workmanship is the foundation of trust with our customers.",
    },
    {
      name: "Mike Johnson",
      role: "Senior Plumber",
      experience: "15+ years",
      specialty: "Water Heater Systems, HVAC Plumbing",
      image:
        "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGx1bWJlcnxlbnwwfHwwfHx8MA%3D%3D&w=400&q=80",
      certifications: ["Journeyman Plumber", "Water Quality Specialist"],
      quote:
        "Every pipe tells a story, and I'm here to make sure it's a good one.",
    },
    {
      name: "Sarah Davis",
      role: "Service Manager",
      experience: "12+ years",
      specialty: "Customer Relations, Project Coordination",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c2VydmljZSUyMG1hbmFnZXJ8ZW58MHx8MHx8fDA%3D&w=400&q=80",
      certifications: ["Customer Service Excellence", "Project Management"],
      quote:
        "Building relationships is just as important as building pipelines.",
    },
    {
      name: "David Wilson",
      role: "Drain Specialist",
      experience: "10+ years",
      specialty: "Hydro Jetting, Sewer Line Repair",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGx1bWJlcnxlbnwwfHwwfHx8MA%3D%3D&w=400&q=80",
      certifications: ["Drain Cleaning Specialist", "Sewer Line Expert"],
      quote:
        "No drain is too tough when you have the right tools and experience.",
    },
  ];

  const values = [
    {
      icon: FaHandshake,
      title: "Integrity First",
      description:
        "We believe in honest pricing, transparent communication, and doing what's right for our customers every time.",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: FaTools,
      title: "Expert Craftsmanship",
      description:
        "Our plumbers are highly trained professionals who take pride in delivering exceptional workmanship on every job.",
      color: "from-green-500 to-green-600",
    },
    {
      icon: FaClock,
      title: "Reliable Service",
      description:
        "When you have a plumbing emergency, we're here for you 24/7 with fast response times and effective solutions.",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: FaHeart,
      title: "Community Focused",
      description:
        "We're proud to serve our local community and contribute to making it a better place to live and work.",
      color: "from-red-500 to-red-600",
    },
  ];

  const certifications = [
    { name: "Master Plumber License", number: "MPL-8452" },
    { name: "Backflow Prevention Certified", number: "BPC-2298" },
    { name: "Gas Fitting Certified", number: "GFC-6734" },
    { name: "OSHA Safety Certified", number: "OSHA-5567" },
    { name: "EPA Lead-Safe Certified", number: "EPA-8823" },
    { name: "Water Quality Specialist", number: "WQS-4412" },
  ];

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-gray-900">
      <div className="container-custom">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <FaAward className="text-blue-600 dark:text-blue-400" />
            Trusted Since 2008
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Your Trusted{" "}
            <span className="text-blue-600 dark:text-blue-400">Plumbing</span>{" "}
            Partners
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            For over 15 years, we've been the go-to plumbing service for
            homeowners and businesses, delivering reliable solutions with
            unmatched expertise and customer care.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 group"
            >
              <stat.icon className="text-4xl text-blue-600 dark:text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 dark:text-gray-300 font-medium mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Story & Mission Section with Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 mb-16 border border-gray-100 dark:border-gray-700">
          <div className="flex flex-wrap gap-4 mb-8 border-b border-gray-200 dark:border-gray-600 pb-4">
            {[
              { id: "story", label: "Our Story" },
              { id: "mission", label: "Our Mission" },
              { id: "approach", label: "Our Approach" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              {activeTab === "story" && (
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    Building Trust Since 2008
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-lg leading-relaxed">
                    Founded by master plumber John Smith, ProPlumbing started as
                    a one-man operation with a simple mission: provide honest,
                    reliable plumbing services that homeowners could trust.
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-lg leading-relaxed">
                    What began with emergency pipe repairs has grown into a
                    full-service plumbing company serving residential and
                    commercial clients throughout the region. Our growth has
                    been built on one principle: treat every customer like
                    family.
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                    Today, we're proud to have served over 2,500 satisfied
                    customers and completed more than 5,000 successful projects,
                    all while maintaining our commitment to quality and
                    integrity.
                  </p>
                </div>
              )}

              {activeTab === "mission" && (
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    Excellence in Every Pipe
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-lg leading-relaxed">
                    Our mission is to provide exceptional plumbing services that
                    exceed customer expectations through technical expertise,
                    transparent communication, and unwavering commitment to
                    quality.
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-lg leading-relaxed">
                    We believe that great plumbing isn't just about fixing
                    problems—it's about creating lasting solutions that enhance
                    the safety, comfort, and value of your property.
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                    From emergency repairs to complex installations, we approach
                    every project with the same level of professionalism and
                    care that we would expect in our own homes.
                  </p>
                </div>
              )}

              {activeTab === "approach" && (
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    The ProPlumbing Difference
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-lg leading-relaxed">
                    We don't just fix plumbing issues—we provide comprehensive
                    solutions that address the root cause and prevent future
                    problems.
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-lg leading-relaxed">
                    Our process begins with thorough diagnostics, followed by
                    transparent recommendations and upfront pricing. We use only
                    the highest quality materials and industry-best practices to
                    ensure lasting results.
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                    After every job, we conduct quality checks and provide
                    maintenance tips to help you protect your plumbing
                    investment for years to come.
                  </p>
                </div>
              )}
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
              <FaAward className="text-4xl mx-auto mb-4" />
              <h4 className="text-2xl font-bold mb-4">Why Choose Us?</h4>
              <ul className="space-y-3 text-blue-100 text-left">
                <li className="flex items-center gap-3">
                  <FaCheckCircle className="text-green-300 flex-shrink-0" />
                  Licensed, bonded, and fully insured
                </li>
                <li className="flex items-center gap-3">
                  <FaCheckCircle className="text-green-300 flex-shrink-0" />
                  Upfront pricing with no hidden fees
                </li>
                <li className="flex items-center gap-3">
                  <FaCheckCircle className="text-green-300 flex-shrink-0" />
                  24/7 emergency service availability
                </li>
                <li className="flex items-center gap-3">
                  <FaCheckCircle className="text-green-300 flex-shrink-0" />
                  Satisfaction guaranteed on all work
                </li>
                <li className="flex items-center gap-3">
                  <FaCheckCircle className="text-green-300 flex-shrink-0" />
                  Latest technology and equipment
                </li>
                <li className="flex items-center gap-3">
                  <FaCheckCircle className="text-green-300 flex-shrink-0" />
                  Clean, professional service every time
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Our Core Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 group"
              >
                <div
                  className={`bg-gradient-to-r ${value.color} text-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <value.icon className="text-2xl" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {value.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Meet Our{" "}
              <span className="text-blue-600 dark:text-blue-400">
                Expert Team
              </span>
            </h3>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Our team of certified plumbers brings decades of combined
              experience to every job, ensuring the highest quality workmanship
              and customer service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-white text-sm italic">
                      "{member.quote}"
                    </p>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                    {member.name}
                  </h4>
                  <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
                    {member.role}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                    <strong>Experience:</strong> {member.experience}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    <strong>Specialty:</strong> {member.specialty}
                  </p>
                  <div className="space-y-1">
                    {member.certifications.map((cert, certIndex) => (
                      <div key={certIndex} className="flex items-center gap-2">
                        <FaCheckCircle className="text-green-500 text-xs flex-shrink-0" />
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {cert}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Affiliations */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Certifications &{" "}
            <span className="text-blue-600 dark:text-blue-400">
              Affiliations
            </span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FaAward className="text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                    {cert.name}
                  </h4>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">
                    {cert.number}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-300">
              We maintain the highest industry standards and continuously update
              our training to stay current with the latest plumbing technologies
              and safety protocols.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
