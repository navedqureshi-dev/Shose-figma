const ProductCard = ({ image, brand, title, price, bg }) => {
  return (
    <div>
      {/* Image Card */}
      <div
        className={`rounded-2xl ${bg} p-6 flex items-center justify-center `}
      >
        <img
          src={image}
          alt={brand}
          className="h-40 object-contain"
        />
      </div>

      {/* Text */}
      <div className="mt-4 mb-15">
        <h3 className="font-semibold">{brand}</h3>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="font-semibold mt-1">{price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
