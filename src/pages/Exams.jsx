import { useState } from "react";
import { Link } from "react-router-dom";


export default function Exams() {
  const [selectedExam, setSelectedExam] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [activeExam, setActiveExam] = useState(null);

  const exams = [
    {
      name: "Full Stack Developer Final Assessment",
      duration: "90 Days Preparation",
      level: "Beginner → Advanced",
      mode: "Online",
    },
    {
      name: "Frontend Developer (React) Certification Test",
      duration: "45 Days Preparation",
      level: "Beginner → Intermediate",
      mode: "Online",
    },
    {
      name: "Backend Developer (Node / Java / Python) Exam",
      duration: "60 Days Preparation",
      level: "Intermediate",
      mode: "Online",
    },
    {
      name: "Data Analytics with Python Evaluation",
      duration: "30–45 Days Preparation",
      level: "Beginner → Intermediate",
      mode: "Online",
    },
    {
      name: "UI / UX Design Certification Assessment",
      duration: "30 Days Preparation",
      level: "Beginner",
      mode: "Online",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <h1 className="text-4xl font-extrabold text-[#1f3c88] text-center">
          Upcoming IT Certification Exams
        </h1>
        <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
          Upcoming internal assessments and certification exams designed to
          evaluate real-world IT skills and job readiness.
        </p>

        {/* Exam Cards */}
        <div className="mt-16 grid md:grid-cols2 lg:grid-cols-3 gap-8">
          {exams.map((exam, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-lg hover:-translate-y-1 transition"
            >
              <h3 className="text-xl font-bold text-[#1f3c88]">
                {exam.name}
              </h3>

              <div className="mt-4 space-y-2 text-gray-600">
                <p>⏳ Preparation Time: {exam.duration}</p>
                <p>📘 Level: {exam.level}</p>
                <p>💻 Mode: {exam.mode}</p>
              </div>

              <button
                onClick={() => {
                  setSelectedExam(exam.name);
                  setActiveExam(exam);
                  setOpenModal(true);
                }}
                className="mt-6 w-full px-6 py-2 bg-[#1f3c88] text-white rounded-full hover:bg-[#162d66] transition"
              >
                View Exam Details
              </button>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 bg-[#1f3c88] text-white rounded-3xl p-10 text-center">
          <h3 className="text-3xl font-bold">
            Preparing for an IT certification exam?
          </h3>
          <p className="mt-3 text-white/90">
            Get expert mentorship, mock tests, and a clear exam roadmap.
          </p>
          <button className="mt-6 px-8 py-3 bg-white text-[#1f3c88] font-semibold rounded-full hover:bg-gray-100 transition">
            Talk to Mentor
          </button>
        </div>
      </div>

      {/* Exam Details Modal */}
      {openModal && activeExam && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 relative">
            <button
              onClick={() => setOpenModal(false)}
              className="absolute top-4 right-4 text-xl"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold text-[#1f3c88]">
              {activeExam.name}
            </h2>

            <div className="mt-4 space-y-2 text-gray-600">
              <p><strong>Preparation Time:</strong> {activeExam.duration}</p>
              <p><strong>Level:</strong> {activeExam.level}</p>
              <p><strong>Mode:</strong> {activeExam.mode}</p>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold text-lg text-[#1f3c88]">
                Exam Highlights
              </h3>
              <ul className="mt-2 list-disc list-inside text-gray-600 space-y-1">
                <li>Industry-aligned curriculum</li>
                <li>MCQs + practical assignments</li>
                <li>Real-world project evaluation</li>
                <li>Certification on completion</li>
              </ul>
            </div>

            <Link to="/apply-now">
  <button className="hidden md:block px-6 py-2 rounded-full border-2 border-[#1f3c88] text-[#1f3c88] font-semibold hover:bg-[#1f3c88] hover:text-white transition-all duration-300">
    Apply / Register
  </button>
</Link>

          </div>
        </div>
      )}
    </section>
  );
}
