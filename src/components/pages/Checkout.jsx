import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Checkout() {
  const items = useSelector((state) => state.cart.items);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Checkout</h1>
        <p className="text-gray-500 mb-8">Your cart is empty. Add some products first.</p>
        <Link
          to="/products"
          className="inline-flex px-6 py-3 rounded-full bg-green-700 text-white font-semibold hover:bg-green-800 transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-3">Checkout</h1>
      <p className="text-gray-500 mb-8">
        Review your order before placing it.
      </p>

      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 border-b border-gray-100 pb-4 last:border-b-0 last:pb-0"
            >
              <div>
                <p className="font-semibold text-gray-800">{item.title}</p>
                <p className="text-sm text-gray-400">
                  Quantity: {item.quantity}
                </p>
              </div>
              <p className="font-semibold text-gray-800">
                ${Number(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
          <span className="text-gray-500">Total</span>
          <span className="text-2xl font-bold text-gray-900">
            ${total.toFixed(2)}
          </span>
        </div>

        <button
          type="button"
          className="mt-6 w-full rounded-xl bg-green-700 px-6 py-3 text-white font-semibold hover:bg-green-800 transition-colors"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}
