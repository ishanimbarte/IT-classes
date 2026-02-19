export default function ExamDetailsModal({ open, onClose, exam }) {
  if (!open || !exam) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-lg rounded-2xl p-6 relative">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-xl"
        >
          ✕
        </button>

        {/* Content */}
        <h2 className="text-2xl font-bold text-[#1f3c88]">
          {exam.name}
        </h2>

        <div className="mt-4 space-y-2 text-gray-600">
          <p><strong>Preparation Time:</strong> {exam.duration}</p>
          <p><strong>Level:</strong> {exam.level}</p>
          <p><strong>Mode:</strong> {exam.mode}</p>
        </div>

        <div className="mt-6">
          <h3 className="font-semibold text-lg text-[#1f3c88]">
            What this exam includes
          </h3>
          <ul className="mt-2 list-disc list-inside text-gray-600 space-y-1">
            <li>Real-world project based questions</li>
            <li>MCQs + practical coding tasks</li>
            <li>Industry-oriented assessment</li>
            <li>Certification on successful completion</li>
          </ul>
        </div>

        <button className="mt-8 w-full bg-[#1f3c88] text-white py-2 rounded-full hover:bg-[#162d66] transition">
          Apply / Register
        </button>
      </div>
    </div>
  );
}
