const Summary = () => {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 w-full">
      <h2 className="text-xl font-semibold mb-6">Summary</h2>

      <div className="space-y-4 text-gray-600">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>$90.00</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping and delivery</span>
          <span>$20.00</span>
        </div>
        <div className="flex justify-between">
          <span>Tax</span>
          <span>$6.00</span>
        </div>
        <div className="flex justify-between text-red-500">
          <span>Discount</span>
          <span>- $6.00</span>
        </div>
      </div>

      <div className="border-t mt-6 pt-6 flex justify-between font-semibold text-lg">
        <span>Total</span>
        <span>$164.46</span>
      </div>

      <button className="mt-6 w-full bg-black text-white py-3 rounded-full hover:bg-gray-800 transition">
        Checkout →
      </button>
    </div>
  );
};

export default Summary;
