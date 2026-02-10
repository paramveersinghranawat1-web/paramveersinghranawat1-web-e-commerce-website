export default function ProductCard({ product }) {
  return (
    <div className="bg-darkGray rounded-2xl overflow-hidden shadow-lg hover:shadow-gold transition group">
      
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-56 w-full object-cover group-hover:scale-110 transition duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-3">
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <p className="text-primary font-bold">₹ {product.price}</p>

        <button className="mt-2 bg-primary text-black py-2 rounded-lg hover:scale-105 transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
