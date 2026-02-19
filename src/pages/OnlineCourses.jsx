import React from "react";
import { Link } from "react-router-dom";

export default function OnlineCourses() {
  const courses = [
    {
      title: "Web Development",
      description: "Learn HTML, CSS, JavaScript, React, Node.js and more.",
      duration: "3–6 Months",
      level: "Beginner to Advanced",
      link: "/courses/web-dev",
      icon: "💻",
      popular: true,
    },
    {
      title: "UI / UX Design",
      description: "Master design principles, Figma, Adobe XD, and prototyping.",
      duration: "2–4 Months",
      level: "Beginner to Intermediate",
      link: "/courses/ui-ux",
      icon: "🎨",
      popular: false,
    },
    {
      title: "Digital Marketing",
      description: "SEO, social media marketing, Google Ads, and analytics.",
      duration: "1–3 Months",
      level: "Beginner",
      link: "/courses/marketing",
      icon: "📈",
      popular: false,
    },
  ];

  const testimonials = [
    {
      name: "Rohit Sharma",
      feedback: "The Web Development course helped me land my first developer job in 3 months!",
    },
    {
      name: "Ananya Singh",
      feedback: "UI/UX design classes were very practical and easy to follow.",
    },
    {
      name: "Vikram Patel",
      feedback: "Digital Marketing course boosted my freelance career instantly!",
    },
  ];

  return (
    <section className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-extrabold text-[#1f3c88] text-center mb-6">
          Online Courses
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Explore our top online courses and boost your career with practical skills.
        </p>

        {/* Course Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {courses.map((course) => (
            <div
              key={course.title}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition relative"
            >
              {course.popular && (
                <span className="absolute top-4 right-4 bg-yellow-400 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Popular
                </span>
              )}
              <div className="text-3xl mb-2">{course.icon}</div>
              <h2 className="text-xl font-semibold mb-2 text-[#1f3c88]">
                {course.title}
              </h2>
              <p className="text-gray-700 mb-2">{course.description}</p>

              <div className="flex justify-between items-center text-gray-500 mb-4 text-sm">
                <span>🕒 {course.duration}</span>
                <span>🎯 {course.level}</span>
              </div>

              <Link
                to={course.link}
                className="inline-block px-6 py-2 bg-[#1f3c88] text-white rounded-full hover:bg-[#162d66] transition"
              >
                Learn More
              </Link>
            </div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="text-center mb-16">
          {/* <h2 className="text-3xl font-bold text-[#1f3c88] mb-6">Why Choose Us?</h2> */}
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            We provide practical, hands-on courses designed to help you succeed in the real world.
            Learn from industry experts, get personalized feedback, and join a supportive community.
          </p>
          <Link
            to="/enroll"
            className="inline-block px-8 py-3 bg-[#1f3c88] text-white rounded-full hover:bg-[#162d66] transition"
          >
            Enroll Now
          </Link>
        </div>

        {/* Testimonials */}
        <div>
          <h2 className="text-3xl font-bold text-[#1f3c88] text-center mb-10">What Our Students Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg">
                <p className="text-gray-700 mb-4">&ldquo;{t.feedback}&rdquo;</p>
                <h3 className="text-[#1f3c88] font-semibold">- {t.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
