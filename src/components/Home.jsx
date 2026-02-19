import ImgBg from "../assets/coaching-bg.webp";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <section className="relative min-h-[100vh] w-full overflow-hidden flex items-center">
      {/* Background Image */}
      <img
        src={ImgBg}
        alt="Classroom"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-white">
      <div className="max-w-2xl">
        
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-bold leading-tight"
        >
          Learn Smarter.
          <br />
          Build Your Future With Us
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mt-4 text-lg text-gray-200"
        >
          Expert-led online & offline courses designed to help you crack
          competitive exams and master IT skills.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-6 flex flex-wrap gap-4"
        >
          <Link
            to="/it-courses"
            className="px-6 py-3 rounded-full bg-[#1f3c88] hover:bg-[#162d66] transition text-white font-semibold hover:scale-105"
          >
            Explore Courses
          </Link>

          <Link
            to="/contact"
            className="px-6 py-3 rounded-full border border-white hover:bg-white hover:text-black transition font-semibold hover:scale-105"
          >
            Contact Us
          </Link>
        </motion.div>

      </div>
    </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#d2b48c]/80 to-transparent"></div>
    </section>
  );
}
