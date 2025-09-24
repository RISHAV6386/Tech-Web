import React from "react";
import { motion } from "framer-motion";

const products = [
  {
    id: 1,
    name: "AI Analytics Platform",
    description:
      "A powerful AI-driven dashboard for real-time business intelligence and predictive insights.",
    image: "https://www.bing.com/th/id/OIP.6kpj79gqxiTW6P8ZnWRJFQHaEO?w=240&h=211&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2",
    price: "$199/month",
  },
  {
    id: 2,
    name: "Cloud Infrastructure",
    description:
      "Secure, scalable cloud hosting solutions optimized for startups and enterprises.",
    image: "https://www.bing.com/th/id/OIP.el6XXUkt02iSkZ_5tk2AaAHaE8?w=264&h=211&c=8&rs=1&qlt=90&pid=3.1&rm=2",
    price: "Custom Pricing",
  },
  {
    id: 3,
    name: "Collaboration Suite",
    description:
      "A modern workspace platform with chat, video, and document sharing — all in one.",
    image: "https://www.bing.com/th/id/OIP.fK-mOkExs1Pywf7tM1-bfAHaE6?w=260&h=211&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2",
    price: "Free Trial Available",
  },
  {
    id: 4,
    name: "Cybersecurity Shield",
    description:"Advanced threat detection and prevention system to keep your business safe 24/7.",
    image: "https://www.bing.com/th/id/OIP.RmQkFv5W0pv-Qaau_rOT3AHaEo?w=266&h=211&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2",
    price: "$299/year",
  },
];

const ProductPage = () => {
  return (
    <section className="w-full py-20 bg-gray-50" id="products">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Products
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our innovative range of tech solutions designed to help
            businesses grow, scale, and succeed in the digital age.
          </p>
        </motion.div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition overflow-hidden flex flex-col"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              { /* Product Image */ }
              <motion.img
                src={product.image}
                alt={product.name}
                className="w-full h-56 object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />

              {/* Product Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4 flex-grow">
                  {product.description}
                </p>
                <p className="text-blue-600 font-semibold text-lg mb-6">
                  {product.price}
                </p>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-full shadow hover:bg-blue-700 transition text-center"
                >
                  Learn More
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductPage;
