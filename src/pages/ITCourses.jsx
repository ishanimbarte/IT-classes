import { Link } from "react-router-dom";

export default function ITCourses() {
  const courses = [
    {
      title: "Full Stack Web Development (MERN)",
      duration: "6 Months",
      level: "Beginner to Advanced",
      mode: "Online / Offline",
      highlights: [
        "HTML, CSS, JavaScript",
        "React + Node.js",
        "MongoDB & Express",
        "Live Projects & Internship"
      ]
    },
    {
      title: "Frontend Development (React & Next.js)",
      duration: "3 Months",
      level: "Beginner to Intermediate",
      mode: "Online / Offline",
      highlights: [
        "React Fundamentals",
        "Next.js & Routing",
        "Tailwind CSS",
        "Portfolio Projects"
      ]
    },
    {
      title: "Backend Development (Node / Java / Python)",
      duration: "4 Months",
      level: "Intermediate",
      mode: "Online / Offline",
      highlights: [
        "REST APIs",
        "Authentication",
        "Databases",
        "Industry Practices"
      ]
    },
    {
      title: "Data Analytics with Python",
      duration: "3 Months",
      level: "Beginner",
      mode: "Online / Offline",
      highlights: [
        "Python Basics",
        "Pandas & NumPy",
        "Data Visualization",
        "Real Datasets"
      ]
    },
    {
      title: "UI / UX Design (Figma + Basics)",
      duration: "2 Months",
      level: "Beginner",
      mode: "Online / Offline",
      highlights: [
        "UI Principles",
        "UX Research",
        "Figma Design",
        "Design Portfolio"
      ]
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <h2 className="text-4xl font-extrabold text-center text-[#1f3c88]">
        IT & Software Courses
      </h2>

      <div className="mt-12 max-w-7xl mx-auto grid md:grid-cols-3 gap-8 px-6">
        {courses.map((course, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 transition"
          >
            <h3 className="text-xl font-bold text-[#1f3c88]">
              {course.title}
            </h3>

            <div className="mt-4 text-sm text-gray-600 space-y-1">
              <p><strong>Duration:</strong> {course.duration}</p>
              <p><strong>Level:</strong> {course.level}</p>
              <p><strong>Mode:</strong> {course.mode}</p>
            </div>

            <ul className="mt-4 list-disc list-inside text-gray-600 text-sm space-y-1">
              {course.highlights.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <Link
  to={`/it-courses/${course.slug}`}
  className="mt-6 block text-center w-full py-3 rounded-full bg-[#1f3c88] text-white font-semibold hover:bg-[#162d66] transition"
>
  View Course
</Link>
          </div>
        ))}
      </div>
    </section>
  );
}
