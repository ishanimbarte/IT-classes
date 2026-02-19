import { useEffect, useRef } from "react";

export default function AboutPage() {
  const textRef = useRef(null);

  // Text animation on load
  useEffect(() => {
    if (textRef.current) {
      textRef.current.classList.remove("opacity-0", "translate-y-6");
    }
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* HERO + PARALLAX IN ONE ROW */}
      <div className="relative min-h-[80vh] flex items-center">
        {/* Parallax Background */}
        <div
          className="absolute inset-0 bg-fixed bg-center bg-cover"
          style={{ backgroundImage: "url('/parallax-bg.webp')" }}
        ></div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-white/90"></div>

        {/* Content Row */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* LEFT: Hero Content */}
            <div
              ref={textRef}
              className="transition-all duration-700 opacity-0 translate-y-6"
            >
              <span className="inline-block mb-4 px-4 py-1 rounded-md bg-[#abc1ee] text-[#3b6fe5] font-medium">
                About Scholartude WebEducation -
              </span>

              <h1 className="text-4xl md:text-5xl font-extrabold text-[#1f3c88] leading-tight">
                Empowering Minds With
                <br />
                Scholartude Learning
              </h1>

              <p className="mt-4 text-lg text-gray-700">
                <span className="font-semibold">Scholartude WebEducation</span>{" "}
                transforms learning with innovative, accessible, and engaging
                education solutions for all ages, both online and offline.
              </p>


            </div>

            {/* RIGHT: Feature Cards */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-8 rounded-2xl border bg-white shadow-sm hover:shadow-md transition">
                <div className="mb-4 text-[#3b6fe5] text-4xl">👨‍🏫</div>
                <h3 className="text-xl font-bold mb-2">Expert Trainers</h3>
                <p className="text-gray-600">
                  Highly skilled and experienced instructors delivering
                  industry-ready knowledge.
                </p>
              </div>

              <div className="p-8 rounded-2xl border bg-white shadow-sm hover:shadow-md transition">
                <div className="mb-4 text-[#3b6fe5] text-4xl">🏆</div>
                <h3 className="text-xl font-bold mb-2">Success Rate</h3>
                <p className="text-gray-600">
                  Guaranteed excellence with proven results across online and
                  offline programs.
                </p>
              </div>
            </div>
          </div>

          {/* Stats Overlay */}
          <div className="mt-10 flex flex-wrap justify-center gap-10 bg-white rounded-2xl shadow-lg px-8 py-6 max-w-4xl mx-auto">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-[#3b6fe5]">10K+</h3>
              <p className="text-sm text-gray-600">Students</p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-[#3b6fe5]">95%</h3>
              <p className="text-sm text-gray-600">Success Rate</p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-[#3b6fe5]">50+</h3>
              <p className="text-sm text-gray-600">Expert Trainers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
