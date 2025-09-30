export default function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      {/* Left Side Image */}
      <img
        src="/pet.jpg"
        alt="Pet"
        className="w-full h-[320px] object-cover rounded-xl shadow-lg"
      />

      {/* Right Side Details */}
      <div>
        <h2 className="text-3xl font-bold text-emerald-700 mb-4">Welcome to PetCare</h2>
        <p className="text-gray-700 mb-4">
          Best food, toys and beds for your lovely pets. Quality products for healthy and happy lives.
        </p>
        <button className="bg-emerald-700 text-white px-5 py-3 rounded-lg shadow">
          Browse Products
        </button>
      </div>
    </div>
  );
}
