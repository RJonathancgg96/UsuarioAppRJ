import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { clearSession } from "../utils/session";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/user/profile")
      .then(({ data }) => setUser(data))
      .catch((err) => setError(err.response?.data?.message || "Error al cargar perfil"));
  }, []);

  const handleDelete = async () => {
    if (!window.confirm("¿Seguro que deseas eliminar tu cuenta?")) return;
    try {
      await api.delete("/user/profile");
      clearSession();
      navigate("/register");
    } catch (err) {
      setError(err.response?.data?.message || "Error al eliminar cuenta");
    }
  };

  if (error) return <p className="error">{error}</p>;
  if (!user) return <p>Cargando perfil...</p>;

  return (
    <section className="card">
      <h2>Perfil</h2>
      <p><strong>ID:</strong> {user._id}</p>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <div className="actions">
        <Link to="/profile/edit"><button>Editar perfil</button></Link>
        <button onClick={handleDelete}>Eliminar cuenta</button>
      </div>
    </section>
  );
}

export default Profile;