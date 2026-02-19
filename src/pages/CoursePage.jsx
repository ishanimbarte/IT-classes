import React from "react";
import { useParams, Link } from "react-router-dom";

const courseDetails = {
  "web-dev": {
    title: "Web Development",
    description:
      "Learn HTML, CSS, JavaScript, React, Node.js, and build real-world projects.",
    syllabus: [
      "HTML & CSS Basics",
      "JavaScript Fundamentals",
      "ReactJS & Hooks",
      "Node.js & Express",
      "Project: Full Stack App",
    ],
    duration: "3 Months",
  },
  "ui-ux": {
    title: "UI / UX Design",
    description:
      "Master design principles, Figma, Adobe XD, and prototype amazing interfaces.",
    syllabus: [
      "Design Principles & Color Theory",
      "Wireframing & Prototyping",
      "Figma & Adobe XD",
      "User Testing & Feedback",
      "Final Capstone Project",
    ],
    duration: "2 Months",
  },
  marketing: {
    title: "Digital Marketing",
    description:
      "SEO, social media marketing, Google Ads, and analytics to grow your business.",
    syllabus: [
      "SEO Basics",
      "Social Media Marketing",
      "Email & Content Marketing",
      "Google Ads & Analytics",
      "Marketing Campaign Project",
    ],
    duration: "1.5 Months",
  },
};

export default function CoursePage() {
  const { courseId } = useParams(); // get course id from route
  const course = courseDetails[courseId];

  if (!course) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl font-bold text-red-600">Course Not Found</h1>
        <Link to="/online-courses" className="text-blue-600 underline mt-4 inline-block">
          Back to Online Courses
        </Link>
      </div>
    );
  }

  return (
    <section className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-extrabold text-[#1f3c88] mb-6">{course.title}</h1>
        <p className="text-gray-700 mb-6">{course.description}</p>
        <p className="font-semibold mb-4">Duration: {course.duration}</p>

        <h2 className="text-2xl font-bold text-[#1f3c88] mb-4">Syllabus:</h2>
        <ul className="list-disc list-inside text-gray-700 mb-6">
          {course.syllabus.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>

        <Link
          to="/online-courses"
          className="inline-block px-6 py-3 bg-[#1f3c88] text-white rounded-full hover:bg-[#162d66] transition"
        >
          Back to Online Courses
        </Link>
      </div>
    </section>
  );
}
