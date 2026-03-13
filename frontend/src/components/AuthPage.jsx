import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/axios";
import AuthForm from "./AuthForm";
import { saveSession } from "../utils/session";

const config = {
  login: {
    title: "Login",
    endpoint: "/auth/login",
    submitText: "Entrar",
    defaultError: "Error al iniciar sesión",
    initialValues: { email: "", password: "" },
    fields: [
      { type: "email", name: "email", placeholder: "Email", required: true },
      { type: "password", name: "password", placeholder: "Password", required: true },
    ],
    footer: (
      <p>
        ¿No tienes cuenta? <Link to="/register">Register</Link>
      </p>
    ),
  },
  register: {
    title: "Register",
    endpoint: "/auth/register",
    submitText: "Crear cuenta",
    defaultError: "Error al registrar",
    initialValues: { username: "", email: "", password: "" },
    fields: [
      { type: "text", name: "username", placeholder: "Username", required: true },
      { type: "email", name: "email", placeholder: "Email", required: true },
      { type: "password", name: "password", placeholder: "Password", required: true },
    ],
    footer: (
      <p>
        ¿Ya tienes cuenta? <Link to="/login">Login</Link>
      </p>
    ),
  },
};

function AuthPage({ mode }) {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const page = config[mode];

  const submit = async (form) => {
    setError("");
    try {
      const { data } = await api.post(page.endpoint, form);
      saveSession(data.token, data.user);
      navigate("/profile");
    } catch (err) {
      setError(err.response?.data?.message || page.defaultError);
    }
  };

  return <AuthForm {...page} onSubmit={submit} errorText={error} />;
}

export default AuthPage;