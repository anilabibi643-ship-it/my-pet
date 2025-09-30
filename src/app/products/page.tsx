import Link from "next/link";

const products = [
  { id: 1, name: "Dog Food", price: "$45", img: "https://via.placeholder.com/300" },
  { id: 2, name: "Cat Toy", price: "$18", img: "https://via.placeholder.com/300" },
  { id: 3, name: "Pet Bed", price: "$60", img: "https://via.placeholder.com/300" },
];

export default function ProductsPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-emerald-700 mb-6">Our Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="bg-white p-4 rounded-xl shadow text-center">
            <img src={p.img} alt={p.name} className="w-full h-40 object-cover mb-3 rounded" />
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-emerald-700 font-bold">{p.price}</p>
            <Link
              href={`/products/${p.id}`}
              className="mt-2 inline-block bg-emerald-700 text-white px-4 py-2 rounded"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
