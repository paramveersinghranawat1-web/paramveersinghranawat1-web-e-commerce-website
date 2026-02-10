import ProductCard from "../components/ProductCard";

const products = [
  {
    id: 1,
    name: "Premium Shoes",
    price: 2999,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 4999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
  },
  {
    id: 3,
    name: "Wireless Headphones",
    price: 3999,
    image: "https://images.unsplash.com/photo-1518441312325-dc36c4bcb7aa",
  },
];

export default function Products() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8 text-primary">
        Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}
