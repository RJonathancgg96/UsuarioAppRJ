import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function EditProfile() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const { data } = await api.get("/user/profile");
        setForm({
          username: data.username || "",
          email: data.email || "",
          password: "",
        });
      } catch (err) {
        setError(err.response?.data?.message || "Error al cargar datos");
      }
    };

    loadProfile();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const body = {
        username: form.username,
        email: form.email,
      };

      if (form.password.trim()) {
        body.password = form.password;
      }

      const { data } = await api.put("/user/profile", body);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/profile");
    } catch (err) {
      setError(err.response?.data?.message || "Error al actualizar");
    }
  };

  return (
    <div>
      <h2>Editar perfil</h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 300 }}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Nueva password (opcional)"
          value={form.password}
          onChange={handleChange}
        />

        <button type="submit">Guardar cambios</button>
      </form>

      {error && <p>{error}</p>}
    </div>
  );
}

export default EditProfile;