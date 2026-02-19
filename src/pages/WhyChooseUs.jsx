export default function WhyChooseUs() {
  const points = [
    {
      title: "Industry-Aligned Curriculum",
      desc: "Courses designed with current industry needs and future trends in mind.",
      icon: "🎯",
    },
    {
      title: "Hybrid Learning Model",
      desc: "Flexible online + offline learning to suit every student’s lifestyle.",
      icon: "🔄",
    },
    {
      title: "Expert Faculty",
      desc: "Learn from highly experienced trainers and subject-matter experts.",
      icon: "👨‍🏫",
    },
    {
      title: "Proven Results",
      desc: "Consistent success rates with thousands of successful students.",
      icon: "📈",
    },
    {
      title: "Personalized Mentorship",
      desc: "One-to-one guidance, doubt sessions, and performance tracking.",
      icon: "🤝",
    },
    {
      title: "Career Support",
      desc: "Career guidance, placement assistance, and interview preparation.",
      icon: "🚀",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block mb-3 px-4 py-1 rounded-md bg-[#eaf1ff] text-[#3b6fe5] font-medium">
            Why Scholartude
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1f3c88]">
            Why Choose Scholartude WebEducation
          </h2>
          <p className="mt-4 text-gray-600">
            We focus on quality education, real outcomes, and long-term student
            success.
          </p>
        </div>

        {/* Points Grid */}
        <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((item) => (
            <div
              key={item.title}
              className="p-4 rounded-2xl border bg-white shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-[#1f3c88] mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
