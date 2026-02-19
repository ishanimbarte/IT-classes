import { useState } from "react";

export default function ApplyNow() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    experience: "",
    message: "",
  });

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Application Submitted:", formData);
    alert("Application submitted successfully!");
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-4xl font-extrabold text-[#1f3c88] text-center">
          Apply Now
        </h1>
        <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
          Fill in your details to apply for IT courses, certification exams, and
          career-oriented programs.
        </p>

        <div className="mt-12 bg-white rounded-3xl shadow-lg p-8 md:p-12">
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                required
                onChange={handleChange}
                className="mt-2 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c88]"
                placeholder="Enter your name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                required
                onChange={handleChange}
                className="mt-2 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c88]"
                placeholder="Enter your email"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                required
                onChange={handleChange}
                className="mt-2 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c88]"
                placeholder="Enter your phone number"
              />
            </div>

            {/* Course */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Select Course / Exam
              </label>
              <select
                name="course"
                required
                onChange={handleChange}
                className="mt-2 w-full px-4 py-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#1f3c88]"
              >
                <option value="">Select an option</option>
                <option>Full Stack Development</option>
                <option>Frontend (React)</option>
                <option>Backend (Node / Java / Python)</option>
                <option>Data Analytics with Python</option>
                <option>UI / UX Design</option>
                <option>IT Certification Exam</option>
              </select>
            </div>

            {/* Experience */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Experience Level
              </label>
              <select
                name="experience"
                onChange={handleChange}
                className="mt-2 w-full px-4 py-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#1f3c88]"
              >
                <option value="">Select experience</option>
                <option>Student / Beginner</option>
                <option>0–1 Year</option>
                <option>1–3 Years</option>
                <option>3+ Years</option>
              </select>
            </div>

            {/* Message */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">
                Message (Optional)
              </label>
              <textarea
                name="message"
                rows="4"
                onChange={handleChange}
                className="mt-2 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c88]"
              ></textarea>
            </div>

            {/* Submit + Pay button (visible but no payment logic) */}
            <div className="md:col-span-2 text-center">
              <button
                type="submit"
                className="mt-6 px-10 py-3 bg-[#1f3c88] text-white font-semibold rounded-full hover:bg-[#162d66] transition"
              >
                Submit Application
              </button>

              <button
                type="button"
                className="mt-4 ml-4 px-10 py-3 border-2 border-[#1f3c88] text-[#1f3c88] font-semibold rounded-full hover:bg-[#1f3c88] hover:text-white transition"
              >
                Register & Pay
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
