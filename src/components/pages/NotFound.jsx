import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] gap-4 text-center px-4">
      <h1 className="text-8xl font-bold text-green-700">404</h1>
      <h2 className="text-2xl font-semibold text-gray-800">Page Not Found</h2>
      <p className="text-gray-400 max-w-sm">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <button
        onClick={() => navigate("/")}
        className="mt-4 px-6 py-3 bg-green-700 text-white rounded-full font-semibold hover:bg-green-800 transition-colors text-sm"
      >
        Back to Home
      </button>
    </div>
  );
}