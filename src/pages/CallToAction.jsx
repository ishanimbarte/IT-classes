export default function CallToAction() {
  return (
    <section className="relative py-20 bg-[#8298cd] overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-white"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="bg-[#dadee8] rounded-3xl shadow-2xl p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Text */}
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1f3c88]">
              Ready to Start Your Learning Journey?
            </h2>
            <p className="mt-4 text-gray-600 text-lg">
              Get expert guidance, personalized mentorship, and the right course
              to achieve your academic and career goals.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-4">
            <button className="px-6 py-3 rounded-full bg-[#1f3c88] text-white font-semibold hover:bg-[#162d66] transition">
              Book a Free Demo Class
            </button>
            <button className="px-6 py-3 rounded-full border-2 border-[#1f3c88] text-[#1f3c88] font-semibold hover:bg-[#1f3c88] hover:text-white transition">
              Talk to a Counselor
            </button>
            <button className="px-6 py-3 rounded-full border border-gray-300 text-gray-700 font-semibold hover:border-[#1f3c88] hover:text-[#1f3c88] transition">
              Download Course Brochure
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
