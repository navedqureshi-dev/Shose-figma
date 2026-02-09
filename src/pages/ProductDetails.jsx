const ProductDetails = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
      
      {/* LEFT: Image Gallery */}
      <div className="bg-gray-100 rounded-3xl p-10 flex items-center justify-center relative">
        <img
          src="/Sh-4.png"
          alt="adidas shoe"
          className="max-h-80 object-contain"
        />

        {/* Slider dots */}
        <div className="absolute bottom-6 flex gap-2">
          <span className="w-2 h-2 bg-black rounded-full"></span>
          <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
          <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
        </div>
      </div>

      {/* RIGHT: Product Info */}
      <div className="bg-white rounded-3xl shadow-lg p-8">
        <h3 className="font-semibold text-lg">adidas</h3>
        <p className="text-gray-500 text-sm mt-1">DAILY 3.0 SHOES</p>

        <p className="text-xl font-bold mt-4">$98.99</p>

        {/* Quantity */}
        <div className="mt-8">
          <p className="text-sm font-medium mb-2">Quantity</p>
          <div className="flex items-center gap-4 border rounded-lg w-fit px-4 py-2">
            <button>-</button>
            <span>1</span>
            <button>+</button>
          </div>
        </div>

        <button className="mt-10 w-full bg-black text-white py-4 rounded-xl hover:bg-gray-800 transition">
          Add to Cart
        </button>
      </div>

      {/* BOTTOM LEFT: Description */}
      <div>
        <h4 className="font-semibold mb-4">Description</h4>
        <p className="text-gray-600 text-sm leading-relaxed">
          Energize your look with a fresh take on heritage adidas style.
          The adidas Daily 3.0 Shoes cut a classic profile with a modern suede upper.
        </p>

        <ul className="mt-4 space-y-2 text-sm text-gray-600 list-disc pl-5">
          <li>Regular fit</li>
          <li>Lace closure</li>
          <li>Rubber outsole with vulcanized look</li>
          <li>Imported</li>
        </ul>
      </div>

      {/* BOTTOM RIGHT: Extra Image */}
      <div className="bg-gray-100 rounded-3xl p-6 flex items-center justify-center">
        <img
          src="/Sh-5.png"
          alt="extra shoe"
          className="h-40 object-contain"
        />
      </div>
    </section>
  );
};

export default ProductDetails;
