import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

const API_BASE =
  window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
    ? "http://127.0.0.1:8000"
    : `http://${window.location.hostname}:8000`;

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    fetch(`${API_BASE}/api/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    })
      .then((res) => {
        if (res.ok) {
          navigate("/sitio");
        } else {
          setError("Usuario o contraseña incorrectos");
        }
      })
      .catch((err) => {
        console.error("Error de conexión:", err);
        setError("Error de servidor o conexión con Django");
      });
  };

  const entrarModoLectura = () => {
    navigate("/sitio");
  };

  return (
    <div className="sistema" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", padding: "20px" }}>
      <div className="panel" style={{ width: "100%", maxWidth: "400px", padding: "30px", textAlign: "center" }}>
        <h2 style={{ marginBottom: "20px", color: "#164e3b" }}>Iniciar Sesión</h2>

        {error && <p style={{ color: "#a12626", marginBottom: "15px", fontSize: "14px", fontWeight: "bold" }}>{error}</p>}

        <form onSubmit={handleLogin}>
          <div style={{ textAlign: "left", marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Usuario</label>
            <input
              className="campo"
              type="text"
              placeholder="Ingresa tu usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div style={{ textAlign: "left", marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Contraseña</label>
            <input
              className="campo"
              type="password"
              placeholder="******"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="boton boton-verde" type="submit" style={{ width: "100%", marginBottom: "10px" }}>
            Entrar
          </button>
        </form>

        <button
          className="boton"
          onClick={entrarModoLectura}
          style={{ width: "100%", backgroundColor: "#68796e", color: "white", border: "none" }}
        >
          Entrar como Invitado
        </button>
      </div>
    </div>
  );
}