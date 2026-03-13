import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    const ok = window.confirm("¿Seguro que deseas eliminar tu cuenta?");
    if (!ok) return;

    try {
      await api.delete("/user/profile");
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/register");
    } catch (err) {
      setError(err.response?.data?.message || "Error al eliminar cuenta");
    }
  };

  useEffect(() => {
    let active = true;

    api
      .get("/user/profile")
      .then(({ data }) => {
        if (active) {
          setUser(data);
          setError("");
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || "Error al cargar perfil");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (error) return <p>{error}</p>;
  if (!user) return <p>Cargando perfil...</p>;

  return (
    <div>
      <h2>Perfil</h2>

      <p><strong>ID:</strong> {user._id}</p>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>

      <div style={{ display: "flex", gap: 10 }}>
        <Link to="/profile/edit">
          <button>Editar perfil</button>
        </Link>

        <button onClick={handleDelete}>Eliminar cuenta</button>
      </div>
    </div>
  );
}

export default Profile;