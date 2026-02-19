import React from "react";
import { useParams, Link } from "react-router-dom";

const offlineCourseDetails = {
  "full-stack": {
    title: "Classroom Batch - Full Stack Development",
    description:
      "Interactive classroom sessions with hands-on projects for full stack development.",
    syllabus: [
      "HTML & CSS",
      "JavaScript & React",
      "Node.js & Express",
      "Database & MongoDB",
      "Capstone Project",
    ],
    duration: "3 Months",
  },
  "frontend-react": {
    title: "Weekend Batch - Frontend (React)",
    description:
      "Weekend classes for working professionals to learn React and frontend development.",
    syllabus: [
      "HTML, CSS & JS",
      "React Basics & Hooks",
      "Component Design",
      "API Integration",
      "Mini Projects",
    ],
    duration: "2 Months",
  },
};

export default function OfflineCoursePage() {
  const { courseId } = useParams();
  const course = offlineCourseDetails[courseId];

  if (!course) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl font-bold text-red-600">Course Not Found</h1>
        <Link to="/offline-courses" className="text-blue-600 underline mt-4 inline-block">
          Back to Offline Courses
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
          to="/offline-courses"
          className="inline-block px-6 py-3 bg-[#1f3c88] text-white rounded-full hover:bg-[#162d66] transition"
        >
          Back to Offline Courses
        </Link>
      </div>
    </section>
  );
}
