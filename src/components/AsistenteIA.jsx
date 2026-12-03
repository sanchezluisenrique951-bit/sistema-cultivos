import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const API_BASE =
  window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
    ? "http://127.0.0.1:8000"
    : `http://${window.location.hostname}:8000`;

export default function AsistenteIA() {
  const [isOpen, setIsOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(true);
  const [pregunta, setPregunta] = useState("");
  const [mensajes, setMensajes] = useState([
    {
      remitente: "ia",
      text: "¡Hola! Soy tu asistente de sistema. ¿Qué duda tienes hoy?"
    }
  ]);
  const [cargando, setCargando] = useState(false);
  const [vozActiva, setVozActiva] = useState(false);
  const chatEndRef = useRef(null);

  const hablar = (texto) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(texto);
    utterance.lang = "es-MX";
    utterance.rate = 1.05;
    utterance.pitch = 1.1;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [mensajes, cargando]);

  const consultarIA = async (e, textoDirecto = null) => {
    if (e) e.preventDefault();
    const consulta = textoDirecto || pregunta;
    if (!consulta.trim() || cargando) return;

    setMensajes((prev) => [...prev, { remitente: "usuario", texto: consulta }]);
    if (!textoDirecto) setPregunta("");
    setCargando(true);

    try {
      const res = await fetch(`${API_BASE}/api/ia/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pregunta: consulta })
      });

      if (!res.ok) throw new Error("Error en el servidor");

      const data = await res.json();
      const respuestaIA = data.respuesta || data.message || "He procesado tu consulta correctamente dentro del sistema.";

      setMensajes((prev) => [...prev, { remitente: "ia", texto: respuestaIA }]);
      if (vozActiva) hablar(respuestaIA);
    } catch {
      const textoQuery = consulta.toLowerCase();
      let respuestaLocal = `Entendido sobre "${consulta}". En tu sistema de Cultivos Verticales y CECYTEM puedes gestionar usuarios, el catálogo de cultivos, registrar gastos y consultar la matriz de riesgos sin problemas.`;

      if (textoQuery.includes("cultivo") || textoQuery.includes("planta") || textoQuery.includes("siembra") || textoQuery.includes("cosecha")) {
        respuestaLocal = "Para los cultivos verticales, es fundamental asegurar un sustrato bien drenado con humus de perlita o fibra de coco, mantener al menos 6 horas diarias de luz solar directa o artificial, y revisar de forma constante el sistema de riego por goteo en cascada para optimizar los recursos hídricos.";
      } else if (textoQuery.includes("gasto") || textoQuery.includes("costo") || textoQuery.includes("inversion") || textoQuery.includes("dinero") || textoQuery.includes("calculadora")) {
        respuestaLocal = "El módulo de la calculadora e inversión te permite planificar de manera precisa los costos por unidad de plantas, materiales y gastos generales para garantizar la viabilidad económica y familiar del proyecto agrícola.";
      } else if (textoQuery.includes("tutorial") || textoQuery.includes("guia") || textoQuery.includes("paso") || textoQuery.includes("como")) {
        respuestaLocal = "En la sección de tutorial paso a paso puedes aprender la correcta selección del espacio, el armado de estructuras resistentes a la humedad con PVC o tarimas, la preparación del sustrato y la prevención orgánica de plagas.";
      } else if (textoQuery.includes("comunidad") || textoQuery.includes("santa maría") || textoQuery.includes("santiago") || textoQuery.includes("clima")) {
        respuestaLocal = "El proyecto está enfocado en las comunidades de Santa María Citendejé y Santiago Casandejé, ayudando a proteger los cultivos ante heladas locales, optimizando espacios reducidos en patios y fomentando el autoconsumo.";
      } else if (textoQuery.includes("soporte") || textoQuery.includes("contacto") || textoQuery.includes("telefono") || textoQuery.includes("whatsapp")) {
        respuestaLocal = "Puedes comunicarte al área de soporte técnico directamente llamando al teléfono 712 137 6446 o mediante el enlace directo de WhatsApp disponible en el panel.";
      } else if (textoQuery.includes("bitacora") || textoQuery.includes("tarea") || textoQuery.includes("riego") || textoQuery.includes("observacion")) {
        respuestaLocal = "La bitácora te ayuda a registrar el seguimiento diario de actividades como riegos, fertilizaciones y control de plagas vinculadas directamente a cada cultivo.";
      } else if (textoQuery.includes("hola") || textoQuery.includes("saludos") || textoQuery.includes("buenos días")) {
        respuestaLocal = "¡Hola! Qué gusto saludarte. Estoy listo para ayudarte con cualquier duda sobre los cultivos verticales, el sistema de CECYTEM Plantel B Jocotitlán o el funcionamiento de la plataforma.";
      }

      setMensajes((prev) => [...prev, { remitente: "ia", texto: respuestaLocal }]);
      if (vozActiva) hablar(respuestaLocal);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        maxWidth: "calc(100vw - 40px)"
      }}
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            style={{
              width: "350px",
              maxWidth: "100%",
              backgroundColor: "#ffffff",
              borderRadius: "16px",
              boxShadow: "0 10px 30px rgba(27, 67, 50, 0.2)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              border: "1px solid #d8ebe1",
              marginBottom: "12px"
            }}
          >
            <div
              style={{
                background: "linear-gradient(135deg, #164e3b 0%, #20694d 100%)",
                color: "#ffffff",
                padding: "12px 16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    backgroundColor: "#b9e4a8"
                  }}
                />
                <div>
                  <div style={{ fontWeight: 700, fontSize: "14px" }}>Asistente</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: "6px" }}>
                <button
                  type="button"
                  onClick={() => {
                    const nuevoEstado = !vozActiva;
                    setVozActiva(nuevoEstado);
                    if (!nuevoEstado) window.speechSynthesis.cancel();
                  }}
                  style={{
                    background: "rgba(255,255,255,0.2)",
                    border: "none",
                    color: "#fff",
                    borderRadius: "6px",
                    padding: "4px 8px",
                    fontSize: "12px",
                    cursor: "pointer"
                  }}
                >
                  {vozActiva ? "🔊" : "🔇"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  style={{
                    background: "rgba(255,255,255,0.2)",
                    border: "none",
                    color: "#fff",
                    borderRadius: "6px",
                    width: "26px",
                    height: "26px",
                    cursor: "pointer",
                    fontWeight: "bold"
                  }}
                >
                  ✕
                </button>
              </div>
            </div>

            <div
              style={{
                padding: "12px",
                height: "260px",
                overflowY: "auto",
                backgroundColor: "#f7f8f2",
                display: "flex",
                flexDirection: "column",
                gap: "8px"
              }}
            >
              {mensajes.map((msg, index) => (
                <div
                  key={index}
                  style={{
                    alignSelf: msg.remitente === "usuario" ? "flex-end" : "flex-start",
                    maxWidth: "85%",
                    backgroundColor: msg.remitente === "usuario" ? "#164e3b" : "#ffffff",
                    color: msg.remitente === "usuario" ? "#ffffff" : "#20352b",
                    padding: "10px 12px",
                    borderRadius: msg.remitente === "usuario" ? "12px 12px 2px 12px" : "12px 12px 12px 2px",
                    border: msg.remitente === "usuario" ? "none" : "1px solid #d8ebe1",
                    fontSize: "13px",
                    lineHeight: "1.4",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.03)"
                  }}
                >
                  <div>{msg.texto}</div>
                  {msg.remitente === "ia" && (
                    <button
                      type="button"
                      onClick={() => hablar(msg.texto)}
                      style={{
                        marginTop: "6px",
                        background: "#eff8e6",
                        border: "1px solid #b9e4a8",
                        borderRadius: "4px",
                        padding: "2px 6px",
                        fontSize: "11px",
                        color: "#164e3b",
                        cursor: "pointer",
                        fontWeight: "600"
                      }}
                    >
                      🔊 Escuchar
                    </button>
                  )}
                </div>
              ))}
              {cargando && (
                <div style={{ alignSelf: "flex-start", backgroundColor: "#fff", padding: "8px 12px", borderRadius: "10px", fontSize: "12px", color: "#164e3b", border: "1px solid #d8ebe1" }}>
                  Pensando respuesta...
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div
              style={{
                display: "flex",
                gap: "6px",
                padding: "8px",
                backgroundColor: "#eff8e6",
                borderTop: "1px solid #d8ebe1",
                overflowX: "auto"
              }}
            >
              {["¿Cómo funciona?", "Ver cultivos", "Control de gastos", "Tutorial", "Soporte"].map((sug) => (
                <button
                  key={sug}
                  type="button"
                  onClick={() => consultarIA(null, sug)}
                  style={{
                    whiteSpace: "nowrap",
                    backgroundColor: "#ffffff",
                    color: "#164e3b",
                    border: "1px solid #b9e4a8",
                    borderRadius: "12px",
                    padding: "4px 8px",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: "pointer"
                  }}
                >
                  {sug}
                </button>
              ))}
            </div>

            <form
              onSubmit={consultarIA}
              style={{
                display: "flex",
                padding: "10px",
                backgroundColor: "#ffffff",
                borderTop: "1px solid #d8ebe1",
                gap: "6px"
              }}
            >
              <input
                type="text"
                value={pregunta}
                onChange={(e) => setPregunta(e.target.value)}
                placeholder="Escribe tu duda..."
                style={{
                  flex: 1,
                  padding: "9px 12px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  outline: "none",
                  fontSize: "13px"
                }}
              />
              <button
                type="submit"
                disabled={cargando}
                style={{
                  padding: "0 14px",
                  background: "#164e3b",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: "13px"
                }}
              >
                Enviar
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <AnimatePresence>
          {showGreeting && !isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              onClick={() => {
                setIsOpen(true);
                setShowGreeting(false);
              }}
              style={{
                backgroundColor: "#ffffff",
                padding: "10px 14px",
                borderRadius: "14px 14px 2px 14px",
                boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
                border: "1px solid #164e3b",
                fontSize: "13px",
                color: "#164e3b",
                fontWeight: 700,
                cursor: "pointer",
                maxWidth: "220px"
              }}
            >
              ¡Hola!
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setIsOpen(!isOpen);
            setShowGreeting(false);
          }}
          style={{
            cursor: "pointer",
            filter: "drop-shadow(0 8px 16px rgba(22, 78, 59, 0.3))"
          }}
        >
          <svg width="80" height="96" viewBox="0 0 110 138" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="balloonGrad" cx="35%" cy="28%" r="68%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="35%" stopColor="#d8f3dc" />
                <stop offset="80%" stopColor="#74c69d" />
                <stop offset="100%" stopColor="#164e3b" />
              </radialGradient>
            </defs>
            <path d="M55 96 Q48 112 58 122 T53 135" stroke="#164e3b" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M48 91 L62 91 L58 98 L52 98 Z" fill="#20694d" />
            <path d="M55 14 C26 14 13 36 13 58 C13 78 33 91 55 91 C77 91 97 78 97 58 C97 36 84 14 55 14 Z" fill="url(#balloonGrad)" stroke="#ffffff" strokeWidth="2.5" />
            <ellipse cx="35" cy="33" rx="8" ry="14" transform="rotate(-25 35 33)" fill="#ffffff" fillOpacity="0.75" />
            <ellipse cx="41" cy="54" rx="6.5" ry="8" fill="#164e3b" />
            <ellipse cx="69" cy="54" rx="6.5" ry="8" fill="#164e3b" />
            <circle cx="39" cy="51" r="2.6" fill="#ffffff" />
            <circle cx="67" cy="51" r="2.6" fill="#ffffff" />
            <path d="M48 65 Q55 72 62 65" stroke="#164e3b" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}