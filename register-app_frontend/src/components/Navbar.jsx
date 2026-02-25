import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between">
      <Link to="/" className="font-bold text-xl">
        FullStack App
      </Link>

      <div className="space-x-4">
        {!user ? (
          <>
            <Link to="/login" className="hover:text-yellow-400">
              Login
            </Link>

            <Link to="/register" className="hover:text-yellow-400">
              Register
            </Link>
          </>
        ) : (
          <>
            <Link to="/profile" className="hover:text-yellow-400">
              Profile
            </Link>

            <button
              onClick={logout}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}