import { useState } from "react";

const baseStyle = { display: "grid", gap: 10 };

function AuthForm({ title, initialValues, fields, onSubmit, submitText, footer, errorText }) {
  const [form, setForm] = useState(initialValues);
  const [loading, setLoading] = useState(false);

  const handleChange = ({ target }) => {
    setForm((prev) => ({ ...prev, [target.name]: target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(form);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card narrow">
      <h2>{title}</h2>
      <form onSubmit={handleSubmit} style={baseStyle}>
        {fields.map((field) => (
          <input
            key={field.name}
            {...field}
            value={form[field.name]}
            onChange={handleChange}
          />
        ))}
        <button type="submit" disabled={loading}>
          {loading ? "Procesando..." : submitText}
        </button>
      </form>
      {errorText && <p className="error">{errorText}</p>}
      {footer}
    </section>
  );
}

export default AuthForm;