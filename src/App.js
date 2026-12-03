import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CultivosDashboard from "./CultivosDashboard";
import AsistenteIA from "./components/AsistenteIA";
import "./App.css";

const CAROUSEL_IMAGES = [
  "https://img.magnific.com/fotos-premium/jardin-vertical-jardin-comunitario-cultivo-verduras-hierbas-creado-ia-generativa_124507-205029.jpg?w=2000",
  "https://colombiaverde.com.co/wp-content/uploads/2023/05/granjas-verticales-con-cultivos-en-forma-de-rascacielos.jpg",
  "https://cdn.portalfruticola.com/2025/05/hv123-1024x683.jpg",
  "https://th.bing.com/th/id/R.79d9c9856f88ffe1d346f0ce3a8b87ee?rik=12eJ1t7OJpKXrg&riu=http%3a%2f%2fhidroponia.mx%2fwp-content%2fuploads%2f2019%2f03%2finvernadero-vertical-4-3-1.jpg&ehk=XXuWZ1IfPjajHLfkhES9sNVTkTzel8QjZD0iw7br%2fl8%3d&risl=&pid=ImgRaw&r=0"
];

const API_BASE =
  window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
    ? "http://127.0.0.1:8000"
    : `http://${window.location.hostname}:8000`;

export default function App() {
  const [view, setView] = useState("home");
  const [authMode, setAuthMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ text: "", type: "" });
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  useEffect(() => {
    if (view === "dashboard") return;
    const interval = setInterval(() => {
      setCurrentBgIndex((prevIndex) => (prevIndex + 1) % CAROUSEL_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [view]);

  const handleAuth = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      return setMsg({ text: "Llena todos los campos.", type: "danger" });
    }
    setLoading(true);
    setMsg({ text: "", type: "" });

    try {
      let endpoint = "/api/login/";
      let method = "POST";

      if (authMode === "register") {
        endpoint = "/api/register/";
      } else if (authMode === "recover") {
        endpoint = "/api/recuperar/";
        method = "PUT";
      }

      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      if (res.ok) {
        if (authMode === "register") {
          setMsg({ text: "¡Registro exitoso! Inicia sesión.", type: "success" });
          setTimeout(() => {
            setAuthMode("login");
            setPassword("");
            setMsg({ text: "", type: "" });
          }, 1500);
        } else if (authMode === "recover") {
          setMsg({ text: "¡Contraseña actualizada! Ya puedes entrar.", type: "success" });
          setTimeout(() => {
            setAuthMode("login");
            setPassword("");
            setMsg({ text: "", type: "" });
          }, 1500);
        } else {
          setTimeout(() => {
            setView("dashboard");
            setMsg({ text: "", type: "" });
          }, 800);
        }
      } else {
        const data = await res.json().catch(() => ({}));
        setMsg({
          text:
            data.error ||
            (authMode === "register"
              ? "Error en registro."
              : authMode === "recover"
              ? "No se pudo actualizar la contraseña."
              : "Usuario o contraseña incorrectos."),
          type: "danger"
        });
      }
    } catch (err) {
      console.error(err);
      setMsg({ text: "Error de servidor.", type: "danger" });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setView("home");
    setUsername("");
    setPassword("");
    setMsg({ text: "", type: "" });
  };

  return (
    <div className="sistema" style={{ display: "flex", flexDirection: "column", minHeight: "100vh", position: "relative" }}>
      <header className="barra" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.5rem 1.5rem", zIndex: 10 }}>
        <a className="marca" href="#!" onClick={() => setView("home")} style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}>
          <img
            src="https://iconape.com/wp-content/png_logo_vector/cecytem-logo.png"
            alt="Logo CECYTEM"
            style={{ width: 48, height: 48, objectFit: "contain", filter: "drop-shadow(0px 2px 4px rgba(0,0,0,0.15))" }}
          />
          <span style={{ fontWeight: 800, fontSize: "1.05rem", color: "#edf7f3", letterSpacing: "0.5px" }}>
            Luis Enrique
          </span>
        </a>

        <div className="enlaces" style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          {view !== "dashboard" ? (
            <>
              <button className="boton boton-claro boton-pequeno" onClick={() => setView("dashboard")}>MODO LECTURA</button>
              <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhLQUrkD7y4-5chnAYtCzLLJrEHzeaTyRbwQj-76ryTMU_ivBJZYvC2afLaFGGnUjNlv0jxvLrZjFALj3AIMKDlUVkHxFfjola8Rr0tCiEels8eahI4F7woJ8f7DwPUfvBEGAiT7FoR8jCrjU_roYyltTmbFl7IwQq3_fqQ0dsOVSYOlk4IEV3PnBMPkB9t/w1200-h630-p-k-no-nu/logo%20edomex-colibri.jpg" alt="Edomex" style={{ width: 110, height: 36, objectFit: "cover", borderRadius: 4 }} />
            </>
          ) : (
            <button className="boton boton-peligro" onClick={handleLogout}>Cerrar Sesión</button>
          )}
        </div>
      </header>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
        {view !== "dashboard" && (
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentBgIndex}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2 }}
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  backgroundImage: `linear-gradient(rgba(0,0,0,.5), rgba(0,0,0,.5)), url("${CAROUSEL_IMAGES[currentBgIndex]}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}
              />
            </AnimatePresence>
          </div>
        )}

        <AnimatePresence mode="wait">
          {view === "home" && (
            <motion.div
              key="home"
              style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1rem", minHeight: "calc(100vh - 125px)", zIndex: 1 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div className="panel" style={{ maxWidth: 480, width: "100%", textAlign: "center", backdropFilter: "blur(12px)", backgroundColor: "rgba(255,255,255,.95)", boxShadow: "var(--shadow-lg)" }} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                <h1 style={{ fontSize: "1.8rem", fontWeight: 800, margin: "0.75rem 0 0.5rem", color: "#164e3b" }}>Cultivos Verticales</h1>
                <p style={{ color: "#68796e", fontSize: "0.9rem", marginBottom: "1.25rem" }}>Proyecto PEC - CECYTEM Plantel B Jocotitlán</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <button className="boton boton-verde" onClick={() => { setAuthMode("login"); setView("auth"); setMsg({ text: "", type: "" }); }}>INICIAR SESIÓN</button>
                  <button className="boton boton-filtro" onClick={() => { setAuthMode("register"); setView("auth"); setMsg({ text: "", type: "" }); }}>REGISTRARSE</button>
                </div>
              </motion.div>
            </motion.div>
          )}

          {view === "auth" && (
            <motion.div
              key="auth"
              style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1rem", minHeight: "calc(100vh - 125px)", zIndex: 1 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div className="panel" style={{ maxWidth: 420, width: "100%", backgroundColor: "rgba(255,255,255,.97)", boxShadow: "var(--shadow-lg)" }} initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                <h2 style={{ fontSize: "1.6rem", textAlign: "center", margin: "0 0 0.25rem", fontWeight: 700 }}>
                  {authMode === "register" ? "Crear Cuenta" : authMode === "recover" ? "Recuperar Contraseña" : "Iniciar Sesión"}
                </h2>

                <form onSubmit={handleAuth} style={{ marginTop: "15px" }}>
                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", fontWeight: 600, fontSize: "0.875rem", marginBottom: "0.25rem" }}>Usuario</label>
                    <input
                      type="text"
                      className="campo"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Ingresa tu usuario"
                      required
                    />
                  </div>

                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ display: "block", fontWeight: 600, fontSize: "0.875rem", marginBottom: "0.25rem" }}>
                      {authMode === "recover" ? "Nueva Contraseña" : "Contraseña"}
                    </label>
                    <input
                      type="password"
                      className="campo"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={authMode === "recover" ? "Escribe tu nueva contraseña" : "Ingresa tu contraseña"}
                      required
                    />
                  </div>
                  {authMode === "login" && (
                    <div style={{ textAlign: "right", marginBottom: "1.25rem" }}>
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode("recover");
                          setPassword("");
                          setMsg({ text: "", type: "" });
                        }}
                        style={{
                          background: "none",
                          border: "none",
                          color: "#164e3b",
                          textDecoration: "underline",
                          cursor: "pointer",
                          fontSize: "0.85rem",
                          fontWeight: 600
                        }}
                      >
                        ¿Olvidaste tu contraseña?
                      </button>
                    </div>
                  )}

                  <button type="submit" className="boton boton-verde" style={{ width: "100%", marginBottom: "0.75rem" }} disabled={loading}>
                    {loading
                      ? "Cargando..."
                      : authMode === "register"
                      ? "Registrarme"
                      : authMode === "recover"
                      ? "Actualizar Contraseña"
                      : "Entrar"}
                  </button>

                  {authMode === "recover" ? (
                    <button
                      type="button"
                      className="boton boton-filtro"
                      style={{ width: "100%" }}
                      onClick={() => {
                        setAuthMode("login");
                        setMsg({ text: "", type: "" });
                      }}
                    >
                      Volver a Iniciar Sesión
                    </button>
                  ) : (
                    <button type="button" className="boton boton-filtro" style={{ width: "100%" }} onClick={() => setView("home")}>
                      Volver al Inicio
                    </button>
                  )}
                </form>

                {msg.text && (
                  <div
                    className="resultado"
                    style={{
                      marginTop: "1rem",
                      fontSize: "0.875rem",
                      textAlign: "center",
                      borderLeftColor: msg.type === "danger" ? "#a12626" : "#164e3b",
                      backgroundColor: msg.type === "danger" ? "#fde8e8" : "#eff8e6",
                      color: msg.type === "danger" ? "#a12626" : "#164e3b"
                    }}
                  >
                    {msg.text}
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}

          {view === "dashboard" && (
            <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ width: "100%", zIndex: 1 }}>
              <CultivosDashboard onLogout={handleLogout} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer style={{ backgroundColor: "#1b4332", color: "#ffffff", textAlign: "center", padding: "0.75rem 1rem", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.5px", borderTop: "2px solid #2d6a4f", zIndex: 10 }}>
        Somos Leopardos
      </footer>

      <AsistenteIA />
    </div>
  );
}