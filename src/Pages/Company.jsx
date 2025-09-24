import React from "react";

const Company = () => {
  return (
    <section className="w-full py-16 bg-gray-50" id="company">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-gray-800 mb-6">
          About Our Company
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
          We are a pioneering tech startup dedicated to building cutting-edge
          digital solutions. Our mission is to simplify complex technology and
          empower businesses to scale seamlessly in the digital age.
        </p>

        {/* Company Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Who We Are</h3>
            <p className="text-gray-600">
              A team of engineers, designers, and innovators with a passion for
              solving real-world challenges.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">What We Do</h3>
            <p className="text-gray-600">
              We build scalable software, AI-driven solutions, and web
              applications tailored for startups & enterprises.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Our Vision</h3>
            <p className="text-gray-600">
              To be the go-to innovation hub for digital transformation across
              the globe.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12">
          <a
            href="#contact"
            className="inline-block px-8 py-3 bg-blue-600 text-white font-semibold rounded-full shadow hover:bg-blue-700 transition"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Company;
