const CartItem = ({ image, brand, title, price }) => {
  return (
    <div className="flex gap-6 border-b pb-6">
      {/* Image */}
      <div className="bg-gray-100 rounded-2xl p-4 w-32 flex justify-center">
        <img src={image} alt={brand} className="h-24 object-contain" />
      </div>

      {/* Details */}
      <div className="flex-1">
        <div className="flex justify-between">
          <div>
            <h3 className="font-semibold">{brand}</h3>
            <p className="text-gray-500 text-sm">{title}</p>
          </div>
          <p className="font-semibold">{price}</p>
        </div>

        {/* Quantity */}
        <div className="flex items-center gap-4 mt-4">
          <div className="flex items-center border rounded-full px-4 py-1">
            <button className="px-2">-</button>
            <span className="px-2">1</span>
            <button className="px-2">+</button>
          </div>

          <button className="text-sm text-gray-500 hover:underline">
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
