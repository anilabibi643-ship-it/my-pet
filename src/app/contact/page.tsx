export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-emerald-700 mb-4">Contact Us</h2>
      <form className="space-y-4 bg-white p-6 rounded-xl shadow">
        <input type="text" placeholder="Your Name" className="w-full p-2 border rounded" />
        <input type="email" placeholder="Your Email" className="w-full p-2 border rounded" />
        <textarea placeholder="Message" rows={4} className="w-full p-2 border rounded"></textarea>
        <button type="submit" className="bg-emerald-700 text-white px-4 py-2 rounded">
          Send
        </button>
      </form>
    </div>
  );
}
