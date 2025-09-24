import React from "react";
import { motion } from "framer-motion";
import { Linkedin, Twitter, Github } from "lucide-react";

const teamMembers = [
  {
    id: 1,
    name: "Aarav Sharma",
    role: "Founder & CEO",
    bio: "Tech visionary with 10+ years in building scalable SaaS products.",
    image: "https://www.bing.com/th/id/OIP.rqCLeUh60W3_uPPQAkHTKgHaLF?w=156&h=211&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2",
    linkedin: "#",
    twitter: "#",
    github: "#",
  },
  {
    id: 2,
    name: "Neha Kapoor",
    role: "CTO",
    bio: "Cloud & AI specialist leading our engineering and product strategy.",
    image: "https://th.bing.com/th/id/OIP.os7uM5TJXlUufJbHt9t7UAHaHa?w=190&h=191&c=7&r=0&o=7&pid=1.7&rm=3",
    linkedin: "#",
    twitter: "#",
    github: "#",
  },
  {
    id: 3,
    name: "Rahul Verma",
    role: "Lead Designer",
    bio: "Passionate about creating seamless and human-centered product experiences.",
    image: "data:image/webp;base64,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",
    linkedin: "#",
    twitter: "#",
    github: "#",
},
{
    id: 4,
    name: "Simran Kaur",
    role: "Head of Marketing",
    bio: "Driving growth through data-driven strategies and storytelling.",
    image: "https://th.bing.com/th/id/OIP.vQcH6uRqJd1SIpce-41uUgHaLH?w=141&h=211&c=7&r=0&o=7&pid=1.7&rm=3",
    linkedin: "#",
    twitter: "#",
    github: "#",
  },
];

const TeamPage = () => {
  return (
    <section className="w-full py-20 bg-white" id="team">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Meet Our Team
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A passionate team of innovators, engineers, and creators dedicated to
            building the future of technology.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              className="bg-gray-50 rounded-2xl shadow-md hover:shadow-xl transition flex flex-col items-center p-6 text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Avatar */}
              <motion.img
                src={member.image}
                alt={member.name}
                className="w-32 h-32 object-cover rounded-full mb-4"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              />

              {/* Info */}
              <h3 className="text-xl font-semibold text-gray-800">
                {member.name}
              </h3>
              <p className="text-blue-600 font-medium">{member.role}</p>
              <p className="text-gray-600 text-sm mt-3">{member.bio}</p>

              {/* Socials */}
              <div className="flex gap-4 mt-5">
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    className="text-gray-500 hover:text-blue-600 transition"
                  >
                    <Linkedin size={20} />
                  </a>
                )}
                {member.twitter && (
                  <a
                    href={member.twitter}
                    className="text-gray-500 hover:text-blue-400 transition"
                  >
                    <Twitter size={20} />
                  </a>
                )}
                {member.github && (
                  <a
                    href={member.github}
                    className="text-gray-500 hover:text-gray-800 transition"
                  >
                    <Github size={20} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamPage;
