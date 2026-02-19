import React from "react";
import { Link } from "react-router-dom";

export default function OfflineCourses() {
  const offlineCourses = [
    {
      title: "Classroom Batch - Full Stack Development",
      description:
        "Interactive classroom sessions with hands-on projects for full stack development.",
      duration: "4–6 Months",
      level: "Beginner to Advanced",
      link: "/offline-courses/full-stack",
      icon: "💻",
      popular: true,
    },
    {
      title: "Weekend Batch - Frontend (React)",
      description:
        "Weekend classes designed for working professionals to learn React and frontend development.",
      duration: "2–3 Months",
      level: "Beginner to Intermediate",
      link: "/offline-courses/frontend-react",
      icon: "🎨",
      popular: false,
    },
  ];

  const testimonials = [
    {
      name: "Priya Mehta",
      feedback:
        "The classroom batch was amazing! Hands-on guidance made learning full stack development so easy.",
    },
    {
      name: "Rahul Verma",
      feedback:
        "Weekend React classes helped me upgrade my skills without affecting my work schedule.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-extrabold text-[#1f3c88] text-center mb-6">
          Offline Courses
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Explore our offline classroom and weekend batch courses with live instructors.
        </p>

        {/* Offline Course Cards */}
        <div className="grid md:grid-cols-2 gap-6 px-10 mb-20">
          {offlineCourses.map((course) => (
            <div
              key={course.title}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition relative"
            >
              {course.popular && (
                <span className="absolute top-4 right-4 bg-yellow-400 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Popular
                </span>
              )}
              <div className="text-3xl mb-4">{course.icon}</div>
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

        {/* Why Choose Offline Learning */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[#1f3c88] mb-6">
            Why Choose Offline Learning?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            Our offline courses provide live interaction with expert instructors, hands-on practice, and real-time doubt clearing. 
            Gain the confidence and skills to excel in your career with guided mentorship.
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
          <h2 className="text-3xl font-bold text-[#1f3c88] text-center mb-10">
            What Our Offline Students Say
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((t, index) => (
              <div key={index} className="bg-white hover:bg-blue-50 p-6 rounded-2xl shadow-lg">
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
