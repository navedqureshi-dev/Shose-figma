import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    brand: "Off-White",
    title: 'Out Of Office "Ooo" sneakers',
    price: "$775",
    image: "/Sh-1.png",
    bg: "bg-gray-100",
  },
  {
    id: 2,
    brand: "Nike",
    title: "Nike Air Force Premium",
    price: "$200",
    image: "/Sh-2.png",
    bg: "bg-gray-100",
  },
  {
    id: 3,
    brand: "Nike",
    title: "Nike Air Force Premium",
    price: "$98.23",
    image: "/Sh-3.png",
    bg: "bg-gray-100",
  },
  {
    id: 4,
    brand: "adidas",
    title: "DAILY 3.0 SHOES",
    price: "$98.99",
    image: "/Sh-4.png",
    bg: "bg-gray-200",
  },
];

const ProductList = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 mt-16">
      <h2 className="text-2xl font-semibold mb-8">
        Explore our latest drops
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((item) => (
          <ProductCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
};

export default ProductList;
