import { useState } from "react";
import ApplyModal from "../pages/ApplyModal";

export default function Careers() {
  // ✅ STATE MUST BE INSIDE THE COMPONENT
  const [open, setOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");

  const openings = [
    {
      role: "Full Stack Development Trainer",
      type: "Full Time",
      location: "Offline / Hybrid",
    },
    {
      role: "Frontend (React) Mentor",
      type: "Part Time",
      location: "Online",
    },
    {
      role: "Academic Counselor",
      type: "Full Time",
      location: "Offline",
    },
    {
      role: "UI/UX Trainer",
      type: "Part Time",
      location: "Online",
    },
  ];

  return (
    <>
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-extrabold text-[#1f3c88] text-center">
            Careers at Scholartude
          </h1>

          <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
            Join our mission to shape careers and transform education through
            quality teaching and mentorship.
          </p>

          <h2 className="mt-20 text-3xl font-bold text-[#1f3c88] text-center">
            Current Openings
          </h2>

          <div className="mt-10 grid md:grid-cols-2 gap-8">
            {openings.map((job, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl shadow-lg"
              >
                <h3 className="text-xl font-bold">{job.role}</h3>
                <p className="mt-2 text-gray-600">
                  {job.type} · {job.location}
                </p>

                {/* ✅ THIS NOW WORKS */}
                <button
                  onClick={() => {
                    setSelectedRole(job.role);
                    setOpen(true);
                  }}
                  className="mt-4 px-6 py-2 bg-[#1f3c88] text-white rounded-full"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ✅ MODAL RENDER */}
      <ApplyModal
        open={open}
        setOpen={setOpen}
        selectedRole={selectedRole}
      />
    </>
  );
}
