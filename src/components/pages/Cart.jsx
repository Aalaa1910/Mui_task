import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart,
} from "../../redux/cartSlice";

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((state) => state.cart.items);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-16 w-16 text-gray-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 3h2l.4 2M7 13h10l4-9H5.4M7 13L5.4 5M7 13l-1.5 6h13"
          />
        </svg>
        <h2 className="text-xl font-semibold text-gray-500">Empty Cart</h2>
        <p className="text-sm text-gray-400">You haven&apos;t added any products yet.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Cart</h1>

      <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 pb-3 border-b border-gray-200 text-sm text-gray-400">
        <span>Description</span>
        <span className="text-center">Quantity</span>
        <span className="text-center">Remove</span>
        <span className="text-right">Price</span>
      </div>

      {items.map((item) => (
        <div
          key={item.id}
          className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 items-center py-5 border-b border-gray-100"
        >
          <div className="flex items-center gap-4">
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-16 h-16 object-contain bg-gray-50 rounded-lg p-1"
            />
            <div>
              <p className="font-semibold text-gray-800 text-sm">{item.title}</p>
              <p className="text-xs text-gray-400">Product Code: {item.sku || item.id}</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1">
            <button
              onClick={() => dispatch(incrementQuantity(item.id))}
              className="w-9 h-9 bg-green-700 text-white rounded-md font-bold hover:bg-green-800 transition-colors"
            >
              +
            </button>
            <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
            <button
              onClick={() => dispatch(decrementQuantity(item.id))}
              className="w-9 h-9 bg-gray-100 text-gray-600 rounded-md font-bold hover:bg-gray-200 transition-colors"
            >
              -
            </button>
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className="w-9 h-9 border border-gray-200 text-gray-500 rounded-md hover:bg-red-50 hover:border-red-200 hover:text-red-500 transition-colors"
            >
              x
            </button>
          </div>

          <p className="text-right font-semibold text-gray-800">
            ${Number(item.price * item.quantity).toFixed(2)}
          </p>
        </div>
      ))}

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-end">
        <button
          type="button"
          onClick={() => dispatch(clearCart())}
          className="rounded-lg border border-red-200 px-6 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
        >
          Empty Cart
        </button>

        <div className="border border-gray-200 rounded-lg px-8 py-4 flex items-center justify-between gap-8">
          <span className="text-gray-500 text-sm">Total</span>
          <span className="font-bold text-gray-900">${total.toFixed(2)}</span>
        </div>

        <button
          type="button"
          onClick={() => navigate("/checkout")}
          className="rounded-lg bg-green-700 px-6 py-3 text-sm font-semibold text-white hover:bg-green-800 transition-colors"
        >
          Check Out
        </button>
      </div>
    </div>
  );
}
