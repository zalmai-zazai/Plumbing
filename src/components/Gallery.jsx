// src/components/Gallery.jsx
import { useState } from "react";
import {
  FaExpand,
  FaWater,
  FaWrench,
  FaBath,
  FaFire,
  FaKitchenSet,
} from "react-icons/fa6";

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageLoaded, setImageLoaded] = useState({});

  // Enhanced gallery items with better descriptions and icons
  const galleryItems = [
    {
      id: 1,
      category: "repair",
      title: "Emergency Pipe Burst Repair",
      before:
        "https://plus.unsplash.com/premium_photo-1661921394349-9e3f394d80da?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
      after:
        "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGlwZXxlbnwwfHwwfHx8MA%3D%3D&w=600&q=80",
      description:
        "Emergency pipe burst repair in residential property with complete water damage restoration",
      duration: "3 hours",
      icon: FaWrench,
      badge: "Emergency",
    },
    {
      id: 2,
      category: "installation",
      title: "Tankless Water Heater Installation",
      before:
        "https://plus.unsplash.com/premium_photo-1750594942743-1abf9da981f7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
      after:
        "https://plus.unsplash.com/premium_photo-1663047170515-66632d2a374d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774",
      description:
        "Professional tankless water heater installation with energy efficiency upgrade",
      duration: "4 hours",
      icon: FaFire,
      badge: "Energy Save",
    },
    {
      id: 3,
      category: "drain",
      title: "Commercial Drain Cleaning",
      before:
        "https://images.unsplash.com/photo-1676210133055-eab6ef033ce3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=882",
      after:
        "https://images.unsplash.com/photo-1610645817938-e3c57b27edf0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=400",
      description:
        "Complete drain cleaning and hydro jetting service for commercial kitchen",
      duration: "2 hours",
      icon: FaWater,
      badge: "Commercial",
    },
    {
      id: 4,
      category: "bathroom",
      title: "Luxury Bathroom Remodel",
      before:
        "https://plus.unsplash.com/premium_photo-1663047170515-66632d2a374d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774",
      after:
        "https://images.unsplash.com/photo-1542013936693-884638332954?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774",
      description:
        "Full bathroom plumbing remodel with luxury fixture upgrades",
      duration: "2 days",
      icon: FaBath,
      badge: "Luxury",
    },
    {
      id: 5,
      category: "repair",
      title: "Advanced Leak Detection",
      before:
        "https://plus.unsplash.com/premium_photo-1661884973994-d7625e52631a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171",
      after:
        "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGlwZXxlbnwwfHwwfHx8MA%3D%3D&w=600&q=80",
      description: "Advanced leak detection and non-invasive repair service",
      duration: "5 hours",
      icon: FaWrench,
      badge: "Advanced",
    },
    {
      id: 6,
      category: "installation",
      title: "Modern Kitchen Fixture Installation",
      before:
        "https://plus.unsplash.com/premium_photo-1661342439998-a1444efebad0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=776",
      after:
        "https://images.unsplash.com/photo-1588854337221-4cf9fa96059c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
      description: "Modern fixture installation with smart water technology",
      duration: "6 hours",
      icon: FaKitchenSet,
      badge: "Modern",
    },
  ];

  const categories = [
    { id: "all", name: "All Work", count: galleryItems.length },
    {
      id: "repair",
      name: "Emergency Repairs",
      count: galleryItems.filter((item) => item.category === "repair").length,
    },
    {
      id: "installation",
      name: "Installations",
      count: galleryItems.filter((item) => item.category === "installation")
        .length,
    },
    {
      id: "drain",
      name: "Drain Cleaning",
      count: galleryItems.filter((item) => item.category === "drain").length,
    },
    {
      id: "bathroom",
      name: "Bathroom",
      count: galleryItems.filter((item) => item.category === "bathroom").length,
    },
  ];

  const filteredItems =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  const handleImageLoad = (id) => {
    setImageLoaded((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="gallery" className="section-padding bg-white dark:bg-gray-900">
      <div className="container-custom">
        {/* Enhanced Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <FaExpand className="text-blue-600 dark:text-blue-400" />
            Project Portfolio
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Our{" "}
            <span className="text-blue-600 dark:text-blue-400">
              Transformation
            </span>{" "}
            Gallery
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Witness the remarkable transformations we've achieved for our
            clients. From emergency repairs to complete installations, see how
            we turn plumbing problems into perfect solutions.
          </p>
        </div>

        {/* Enhanced Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 border ${
                activeFilter === category.id
                  ? "bg-blue-600 text-white border-blue-600 shadow-lg scale-105"
                  : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700"
              }`}
            >
              {category.name}
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  activeFilter === category.id
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                }`}
              >
                {category.count}
              </span>
            </button>
          ))}
        </div>

        {/* Enhanced Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
            >
              {/* Image Comparison Container */}
              <div className="relative overflow-hidden">
                <div className="flex relative">
                  {/* Before Image */}
                  <div className="flex-1 relative">
                    <div className="relative overflow-hidden">
                      <img
                        src={item.before}
                        alt={`Before ${item.title}`}
                        className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
                        onLoad={() => handleImageLoad(`before-${item.id}`)}
                      />
                      {!imageLoaded[`before-${item.id}`] && (
                        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
                      )}
                    </div>
                    <div className="bg-blue-500 text-white text-center py-2 text-sm font-semibold">
                      Before
                    </div>
                  </div>

                  {/* After Image */}
                  <div className="flex-1 relative">
                    <div className="relative overflow-hidden">
                      <img
                        src={item.after}
                        alt={`After ${item.title}`}
                        className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
                        onLoad={() => handleImageLoad(`after-${item.id}`)}
                      />
                      {!imageLoaded[`after-${item.id}`] && (
                        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
                      )}
                    </div>
                    <div className="bg-gray-500 text-white text-center py-2 text-sm font-semibold">
                      After
                    </div>
                  </div>
                </div>

                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold text-white ${
                      item.badge === "Emergency"
                        ? "bg-red-500"
                        : item.badge === "Energy Save"
                        ? "bg-green-500"
                        : item.badge === "Commercial"
                        ? "bg-purple-500"
                        : item.badge === "Luxury"
                        ? "bg-yellow-500"
                        : item.badge === "Advanced"
                        ? "bg-blue-500"
                        : "bg-gray-500"
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>

                {/* View Fullscreen Button */}
                <button
                  onClick={() => setSelectedImage(item)}
                  className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
                >
                  <FaExpand className="text-sm" />
                </button>
              </div>

              {/* Content Section */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <item.icon className="text-2xl text-blue-600 dark:text-blue-400" />
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-600">
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Completed in {item.duration}</span>
                  </div>
                  <button
                    onClick={() => setSelectedImage(item)}
                    className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm transition-colors duration-300"
                  >
                    View Details →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaExpand className="text-3xl text-gray-400 dark:text-gray-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              No Projects Found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
              We don't have any projects in this category yet. Check back soon
              or browse our other work!
            </p>
          </div>
        )}

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready for Your Transformation?
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Let us transform your plumbing issues into reliable, long-lasting
              solutions. Get a free estimate for your project today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
                Get Free Estimate
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold py-3 px-8 rounded-lg transition-all duration-300">
                View All Projects
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal - You can enhance this further */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedImage.title}
                </h3>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <img
                    src={selectedImage.before}
                    alt={`Before ${selectedImage.title}`}
                    className="w-full rounded-lg"
                  />
                  <div className="text-center mt-2 text-red-600 font-semibold">
                    Before
                  </div>
                </div>
                <div>
                  <img
                    src={selectedImage.after}
                    alt={`After ${selectedImage.title}`}
                    className="w-full rounded-lg"
                  />
                  <div className="text-center mt-2 text-green-600 font-semibold">
                    After
                  </div>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {selectedImage.description}
              </p>

              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <span>Duration: {selectedImage.duration}</span>
                <span>•</span>
                <span>
                  Category:{" "}
                  {
                    categories.find((cat) => cat.id === selectedImage.category)
                      ?.name
                  }
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
