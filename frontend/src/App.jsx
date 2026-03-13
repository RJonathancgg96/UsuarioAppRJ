import { Link, Route, Routes, useNavigate } from "react-router-dom";
import "./App.css";
import ProtectedRoute from "./components/ProtectedRoute";
import EditProfile from "./pages/EditProfile";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import { clearSession, getToken } from "./utils/session";

function App() {
  const navigate = useNavigate();
  const token = getToken();

  const logout = () => {
    clearSession();
    navigate("/login");
  };

  return (
    <main className="layout">
      <nav className="nav">
        <Link to="/">Inicio</Link>
        {!token && <Link to="/login">Login</Link>}
        {!token && <Link to="/register">Register</Link>}
        {token && <Link to="/profile">Profile</Link>}
        {token && <button onClick={logout}>Logout</button>}
      </nav>

      <Routes>
        <Route path="/" element={<h1>UsuarioApp JWT</h1>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/profile/edit" element={<ProtectedRoute><EditProfile /></ProtectedRoute>} />
      </Routes>
    </main>
  );
}

export default App;