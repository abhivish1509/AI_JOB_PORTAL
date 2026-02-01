import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white shadow px-8 py-4 flex justify-between">
      <Link to="/" className="text-2xl font-bold text-blue-600">
        AI Job Portal
      </Link>

      <div className="space-x-4">
        {!user?.token ? (
          <>
            <Link to="/login" className="text-gray-600">Login</Link>
            <Link to="/register" className="bg-blue-600 text-white px-4 py-2">
              Register
            </Link>
          </>
        ) : (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-2"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
