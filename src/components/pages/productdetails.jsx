import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/cartSlice";
import StarRating from "../StarRating";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`https://dummyjson.com/products/${id}`);
        setProduct(res.data);
      } catch {
        setError("Product not found.");
      }
    };
    fetchProduct();
  }, [id]);

  if (error || !product) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[60vh] gap-4">
        <p className="text-red-500">{error || "Product not found."}</p>
        <button onClick={() => navigate("/products")} className="text-sm text-green-700 underline">
          Back to Products
        </button>
      </div>
    );
  }

  const monthlyPrice = (product.price / 6).toFixed(2);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <button
        onClick={() => navigate("/products")}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-700 mb-8 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Products
      </button>

      <div className="flex flex-col md:flex-row gap-10">

        <div className="flex-1">
          <div className="bg-gray-50 rounded-2xl flex items-center justify-center h-80 overflow-hidden">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="max-h-72 object-contain"
            />
          </div>
        </div>


        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
          <p className="text-sm text-gray-500 mb-3">{product.description}</p>

          <div className="flex items-center gap-2 mb-5">
            <StarRating rating={product.rating} />
            <span className="text-sm text-gray-400">({product.stock})</span>
          </div>

          <div className="mb-1">
            <span className="text-2xl font-bold text-gray-900">${product.price}.00</span>
            <span className="text-gray-400 mx-2">or</span>
            <span className="text-xl font-semibold text-gray-700">${monthlyPrice}/month</span>
          </div>
          <p className="text-xs text-gray-400 mb-4">
            Suggested payments with 6 months special financing
          </p>

          <span
            className={`inline-block text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-5 ${
              product.stock > 0 ? "bg-green-600" : "bg-red-500"
            }`}
          >
            {product.stock > 0 ? "In stock" : "Out of stock"}
          </span>

          <p className="text-sm text-gray-500 mb-2">More information</p>
          <div className="flex gap-3 mb-6">
            <span className="px-4 py-1.5 border border-gray-200 rounded-full text-sm text-gray-600">
              {product.category}
            </span>
            <span className="px-4 py-1.5 border border-gray-200 rounded-full text-sm text-gray-600">
              {product.brand || "N/A"}
            </span>
          </div>

          <div className="flex items-center gap-6 mb-6">
            <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
              >
                −
              </button>
              <span className="px-4 py-2 text-sm font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
              >
                +
              </button>
            </div>
            {product.stock <= 20 && product.stock > 0 && (
              <div>
                <p className="text-sm">
                  Only{" "}
                  <span className="text-orange-500 font-semibold">{product.stock} Items</span>{" "}
                  Left!
                </p>
                <p className="text-xs text-gray-400">Don't miss it</p>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <button className="flex-1 py-3 rounded-full bg-green-700 text-white font-semibold hover:bg-green-800 transition-colors text-sm">
              Buy Now
            </button>
            <button
              onClick={() => dispatch(addToCart(product))}
              className="flex-1 py-3 rounded-full border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors text-sm">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
