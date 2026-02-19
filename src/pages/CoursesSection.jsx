import { Link } from "react-router-dom";

export default function CoursesSection() {
  const courses = [
    {
      title: "Online Courses",
      duration: "3–6 Months",
      level: "Beginner to Advanced",
      mode: "Online",
      icon: "💻",
      path: "/online-courses", // <-- add path
    },
    {
      title: "Offline Courses",
      duration: "4–12 Months",
      level: "Beginner to Advanced",
      mode: "Classroom",
      icon: "🏫",
      path: "/offline-courses",
    },
    {
      title: "IT Courses",
      duration: "2–6 Months",
      level: "Intermediate",
      mode: "Online / Offline",
      icon: "🧑‍💻",
      path: "/it-courses",
    },
    {
      title: "Exam Preparation",
      duration: "6–12 Months",
      level: "All Levels",
      mode: "Hybrid",
      icon: "📝",
      path: "/exams",
    },
  ];

  return (
    <section className="py-20 bg-[#e1e4ec]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block mb-3 px-4 py-1 rounded-md bg-[#eaf1ff] text-[#3b6fe5] font-medium">
            Our Programs
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1f3c88]">
            Explore Our Courses
          </h2>
          <p className="mt-4 text-gray-600">
            Choose from a wide range of career-focused courses designed to help
            you succeed in academics and industry.
          </p>
        </div>

        {/* Course Cards */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course) => (
            <div
              key={course.title}
              className="bg-blue-50 rounded-2xl border shadow-sm hover:shadow-lg transition-all duration-300 p-6 flex flex-col"
            >
              <div className="text-4xl mb-4">{course.icon}</div>
              <h3 className="text-xl font-bold text-[#1f3c88] mb-3">
                {course.title}
              </h3>

              <div className="text-sm text-gray-600 space-y-1 flex-grow">
                <p>
                  <span className="font-semibold">Duration:</span>{" "}
                  {course.duration}
                </p>
                <p>
                  <span className="font-semibold">Level:</span> {course.level}
                </p>
                <p>
                  <span className="font-semibold">Mode:</span> {course.mode}
                </p>
              </div>

              {/* Link instead of button */}
              <Link
                to={course.path}
                className="mt-6 w-full py-2.5 rounded-full border-2 border-[#1f3c88] text-center text-[#1f3c88] font-semibold hover:bg-[#1f3c88] hover:text-white transition"
              >
                View Course
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
