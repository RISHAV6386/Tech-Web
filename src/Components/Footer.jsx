import React from "react";
import { motion } from "framer-motion";
import { Linkedin, Twitter, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Company Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4">TechStartup</h2>
          <p className="text-gray-400">
            Building innovative solutions that empower businesses to scale in the
            digital era.  
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-xl font-semibold text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2">
            <li>
              <a
                href="#company"
                className="hover:text-blue-400 transition"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#products"
                className="hover:text-blue-400 transition"
              >
                Products
              </a>
            </li>
            <li>
              <a
                href="#team"
                className="hover:text-blue-400 transition"
              >
                Team
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-blue-400 transition"
              >
                Contact
              </a>
            </li>
          </ul>
        </motion.div>

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-xl font-semibold text-white mb-4">
            Follow Us
          </h3>
          <div className="flex gap-5">
            <a
              href="#"
              className="text-gray-400 hover:text-blue-400 transition"
            >
              <Linkedin size={22} />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-blue-400 transition"
            >
              <Twitter size={22} />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-blue-400 transition"
            >
              <Github size={22} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} TechStartup. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
