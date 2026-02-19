import { useParams } from "react-router-dom";

export default function CourseDetails() {
  const { courseId } = useParams();

  return (
    <section className="py-40 max-w-6xl mx-auto px-6">
      <h1 className="text-4xl font-extrabold text-[#1f3c88] uppercase">
        {courseId.replace("-", " ")} Course
      </h1>

      <p className="mt-4 text-gray-600 text-lg">
        Detailed curriculum, projects, duration, tools, and career outcomes.
      </p>

      <button className="mt-8 px-8 py-3 bg-[#1f3c88] text-white rounded-full font-semibold hover:bg-[#162d66] transition">
        Book Free Demo
      </button>
    </section>
  );
}
