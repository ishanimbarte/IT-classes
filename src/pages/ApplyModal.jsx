export default function ApplyModal({ open, setOpen, selectedRole }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-white rounded-2xl p-8 w-full max-w-md relative">
        {/* Close Button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-4 right-4 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-[#1f3c88]">
          Apply for {selectedRole}
        </h2>

        <form className="mt-6 space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c88]"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c88]"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c88]"
          />

          <textarea
            placeholder="Why should we hire you?"
            rows="4"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c88]"
          />

          <button
            type="submit"
            className="w-full py-3 bg-[#1f3c88] text-white rounded-full hover:bg-[#162d66] transition"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}
