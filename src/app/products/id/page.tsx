const products = [
  { id: 1, name: "Dog Food", price: "$45", img: "https://via.placeholder.com/400", desc: "Nutritious food for dogs." },
  { id: 2, name: "Cat Toy", price: "$18", img: "https://via.placeholder.com/400", desc: "Interactive toy for cats." },
  { id: 3, name: "Pet Bed", price: "$60", img: "https://via.placeholder.com/400", desc: "Comfortable bed for pets." },
];

export default function ProductDetail({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === Number(params.id));
  if (!product) return <div>Product not found</div>;

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
      <img src={product.img} alt={product.name} className="w-full h-60 object-cover rounded mb-4" />
      <h2 className="text-2xl font-bold text-emerald-700">{product.name}</h2>
      <p className="text-gray-700 my-3">{product.desc}</p>
      <p className="text-xl font-bold text-emerald-700">{product.price}</p>
    </div>
  );
}
