import CartItem from "./CartItem";
import Summary from "./Summary";

const cartItems = [
  {
    id: 1,
    brand: "Nike",
    title: "Nike Air Force Premium",
    price: "$98.23",
    image: "/Sh-3.png",
  },
  {
    id: 2,
    brand: "adidas",
    title: "DAILY 3.0 SHOES",
    price: "$98.23",
    image: "/Sh-4.png",
  },
];

const ViewCarts = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
      
      {/* Left */}
      <div className="lg:col-span-2">
        <h2 className="text-3xl font-bold mb-8">Your Bag</h2>

        <div className="space-y-8">
          {cartItems.map((item) => (
            <CartItem key={item.id} {...item} />
          ))}
        </div>
      </div>

      {/* Right */}
      <Summary />
    </section>
  );
};

export default ViewCarts;
