import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { saveUser } from "../utils/session";

function EditProfile() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/user/profile")
      .then(({ data }) => setForm({ username: data.username || "", email: data.email || "", password: "" }))
      .catch((err) => setError(err.response?.data?.message || "Error al cargar datos"));
  }, []);

  const handleChange = ({ target }) => {
    setForm((prev) => ({ ...prev, [target.name]: target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const { data } = await api.put("/user/profile", {
        username: form.username,
        email: form.email,
        ...(form.password.trim() ? { password: form.password } : {}),
      });

      saveUser(data.user);
      navigate("/profile");
    } catch (err) {
      setError(err.response?.data?.message || "Error al actualizar");
    }
  };

  return (
    <section className="card narrow">
      <h2>Editar perfil</h2>
      <form onSubmit={handleSubmit} className="form-grid">
        <input type="text" name="username" placeholder="Username" value={form.username} onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input type="password" name="password" placeholder="Nueva password (opcional)" value={form.password} onChange={handleChange} />
        <button type="submit">Guardar cambios</button>
      </form>
      {error && <p className="error">{error}</p>}
    </section>
  );
}

export default EditProfile;