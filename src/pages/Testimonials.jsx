/* =========================
   TESTIMONIALS SLIDER
========================= */
import { useState, useEffect } from "react";
import Std1 from "../assets/std1.webp";
import Std2 from "../assets/std2.jpg";;
import Std3 from "../assets/std3.webp";;

const testimonials = [
  {
    name: "Aarav Patil",
    result: "Placed as Frontend Developer",
    image: Std1,
    quote: "Scholartude changed my career path. The mentorship was next level."
  },
  {
    name: "Sneha Kulkarni",
    result: "Cleared Banking Exam",
    image: Std2,
    quote: "Concept clarity and regular tests helped me crack exams confidently."
  },
  {
    name: "Rohit Deshmukh",
    result: "Full Stack Internship",
    image: Std3,
    quote: "Practical learning + real projects made all the difference."
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-[#e1e4ec]">
      <h2 className="text-4xl font-extrabold text-center text-[#1f3c88]">
        Student Success Stories
      </h2>

      <div className="mt-12 max-w-xl mx-auto bg-white rounded-3xl shadow-xl p-8 text-center transition-all duration-700">
        <img
          src={testimonials[index].image}
          className="w-20 h-20 mx-auto rounded-full object-cover"
        />
        <p className="mt-6 text-lg text-gray-600 italic">“{testimonials[index].quote}”</p>
        <h4 className="mt-4 font-bold text-[#1f3c88]">{testimonials[index].name}</h4>
        <span className="text-sm text-gray-500">{testimonials[index].result}</span>
      </div>
    </section>
  );
}

/* =========================
   FACULTY / MENTORS
========================= */

export function Faculty() {
  const mentors = [
    { name: "Mr. Rajesh Sharma", role: "Full Stack Mentor", exp: "8+ Years", img: "/faculty/f1.jpg" },
    { name: "Ms. Neha Verma", role: "Exam Strategy Expert", exp: "10+ Years", img: "/faculty/f2.jpg" },
    { name: "Mr. Amit Joshi", role: "IT Trainer", exp: "6+ Years", img: "/faculty/f3.jpg" }
  ];

  return (
    <section className="py-20 bg-white">
      <h2 className="text-4xl font-extrabold text-center text-[#1f3c88]">
        Meet Our Expert Mentors
      </h2>

      <div className="mt-12 max-w-6xl mx-auto grid md:grid-cols-3 gap-10 px-6">
        {mentors.map((m, i) => (
          <div key={i} className="rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition">
            <img src={m.img} className="w-28 h-28 mx-auto rounded-full object-cover" />
            <h4 className="mt-4 font-bold text-lg">{m.name}</h4>
            <p className="text-[#1f3c88]">{m.role}</p>
            <span className="text-sm text-gray-500">{m.exp}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================
   ADMIN PANEL (LEADS)
========================= */
// Suggested Stack (Frontend Ready)
// React + Tailwind
// Backend: Node + Express
// Database: MongoDB / Firebase
// Fields: Name | Phone | Course | Mode | Date

/* =========================
   SEO SETUP
========================= */
// Use react-helmet
// <Helmet>
// <title>Best Coaching Institute | Scholartude</title>
// <meta name="description" content="Online & Offline coaching for IT & exams with expert mentors." />
// </Helmet>

/* =========================
   WHATSAPP AUTO REPLY
========================= */
// Use WhatsApp Business API / Twilio
// Trigger auto-reply on first message
// Example message:
// "Hi 👋 Thanks for contacting Scholartude! Our counselor will connect with you shortly."