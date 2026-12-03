import React, { useEffect, useState } from "react";
import "./App.css";

const API_BASE = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
  ? "http://127.0.0.1:8000"
  : `http://${window.location.hostname}:8000`;

const PESTANAS = [
  { key: "catalogo", label: "Menú Principal" },
  { key: "usuarios", label: "Usuarios" },
  { key: "cultivos", label: "Cultivos" },
  { key: "gastos", label: "Gastos" },
  { key: "recoleccion", label: "Recolección" },
  { key: "bitacora", label: "Seguimiento" },
  { key: "comunidad", label: "Beneficios" },
  { key: "contacto", label: "Contacto" }
];

const FORM_INICIAL = {
  nombre: "",
  tipo: "Hortaliza",
  tiempo_cosecha_dias: "",
  clima_ideal: "",
  descripcion: "",
  cuidados: "",
  temperatura_ideal: "",
  agua_requerida: "",
  imagen_url: ""
};

export default function CultivosDashboard({ onLogout, isReadOnly }) {
  const [pestanaActual, setPestanaActual] = useState("catalogo");
  const [cultivos, setCultivos] = useState([]);
  const [bitacora, setBitacora] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("Todos");
  const [seleccionado, setSeleccionado] = useState(null);
  const [administrar, setAdministrar] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState(FORM_INICIAL);
  const [formBitacora, setFormBitacora] = useState({ cultivo: "", actividad: "", tipo_tarea: "Riego", observaciones: "" });
  const [calc, setCalc] = useState({ cultivo: "", cantidad: "", costoPlanta: "", materiales: "" });
  const [resultado, setResultado] = useState(null);

  const cargarDatos = () => {
    fetch(`${API_BASE}/api/cultivos/`)
      .then((res) => res.json())
      .then((data) => setCultivos(data))
      .catch((err) => console.error("Error al cargar cultivos:", err));

    fetch(`${API_BASE}/api/bitacora/`)
      .then((res) => res.json())
      .then((data) => setBitacora(data))
      .catch((err) => console.error("Error al cargar bitácora:", err));
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  useEffect(() => {
    if (cultivos.length > 0) {
      const primerId = cultivos[0].id;
      const primerNombre = cultivos[0].nombre;
      if (!cultivos.some(c => c.nombre === calc.cultivo)) setCalc(prev => ({ ...prev, cultivo: primerNombre }));
      if (!formBitacora.cultivo) setFormBitacora(prev => ({ ...prev, cultivo: primerId }));
    }
  }, [cultivos]);

  const visibles = cultivos.filter((c) => {
    const nombre = c.nombre || "";
    const tipo = c.tipo || "Hortaliza";
    const clima = c.clima_ideal || "";
    const coincideBusqueda = `${nombre} ${tipo} ${clima}`.toLowerCase().includes(busqueda.toLowerCase());
    const coincideFiltro = filtro === "Todos" || tipo.toLowerCase().includes(filtro.toLowerCase());
    return coincideBusqueda && coincideFiltro;
  });

  const guardarCultivo = (e) => {
    e.preventDefault();
    if (isReadOnly) return alert("Modo lectura: No autorizado.");
    
    const url = editando !== null 
      ? `${API_BASE}/api/cultivos/${editando}/` 
      : `${API_BASE}/api/cultivos/`;
    const metodo = editando !== null ? "PUT" : "POST";

    fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
      .then((res) => {
        if (res.ok) {
          cargarDatos();
          setForm(FORM_INICIAL);
          setEditando(null);
          setAdministrar(false);
        }
      })
      .catch((err) => console.error(err));
  };

  const eliminarCultivo = (id) => {
    if (isReadOnly) return alert("Modo lectura: No autorizado.");
    if (window.confirm("¿Seguro que deseas eliminar este cultivo?")) {
      fetch(`${API_BASE}/api/cultivos/${id}/`, {
        method: "DELETE"
      }).then((res) => {
        if (res.ok) cargarDatos();
      });
    }
  };

  const guardarBitacora = (e) => {
    e.preventDefault();
    if (isReadOnly) return alert("Modo lectura: No autorizado.");

    fetch(`${API_BASE}/api/bitacora/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formBitacora)
    })
      .then((res) => {
        if (res.ok) {
          cargarDatos();
          setFormBitacora({ cultivo: cultivos[0]?.id || "", actividad: "", tipo_tarea: "Riego", observaciones: "" });
        }
      })
      .catch((err) => console.error(err));
  };

  const calcularInversion = (e) => {
    e.preventDefault();
    const totalPlantas = Number(calc.cantidad) * Number(calc.costoPlanta);
    setResultado({ ...calc, totalPlantas, totalGeneral: totalPlantas + Number(calc.materiales) });
  };

  return (
    <div className="sistema">
      <header className="barra">
        <a href="#inicio" className="marca" onClick={() => { setPestanaActual("catalogo"); setSeleccionado(null); }}>
          Cultivos Agrícolas {isReadOnly ? "(Modo Lectura)" : ""}
        </a>
        <nav className="enlaces">
          {PESTANAS.map(({ key, label }) => (
            <button key={key} onClick={() => { setPestanaActual(key); setSeleccionado(null); }} className={`boton boton-pequeno ${pestanaActual === key ? "boton-activo" : "boton-claro"}`}>
              {label}
            </button>
          ))}
          <button onClick={onLogout} className="boton boton-peligro boton-pequeno">
            {isReadOnly ? "Volver" : "Cerrar sesión"}
          </button>
        </nav>
      </header>

      <main className="contenido">
        {pestanaActual === "catalogo" && (
          <section>
            {seleccionado ? (
              <div className="panel">
                {seleccionado.imagen_url && (
                  <img src={seleccionado.imagen_url} alt={seleccionado.nombre} style={{ width: "100%", maxHeight: "280px", objectFit: "cover", borderRadius: "8px", marginBottom: "1.2rem" }} />
                )}
                <h1 style={{ fontSize: "2rem", margin: "0.5rem 0" }}>{seleccionado.nombre}</h1>
                <span className="insignia">{seleccionado.tipo}</span>
                <p style={{ marginTop: "1rem" }}><strong>Tiempo de Cosecha:</strong> {seleccionado.tiempo_cosecha_dias} días</p>
                <p><strong>Clima Ideal:</strong> {seleccionado.clima_ideal}</p>
                {seleccionado.temperatura_ideal && <p><strong>Temperatura Ideal:</strong> {seleccionado.temperatura_ideal}</p>}
                {seleccionado.agua_requerida && <p><strong>Agua Requerida:</strong> {seleccionado.agua_requerida}</p>}
                {seleccionado.descripcion && <p><strong>Descripción:</strong> {seleccionado.descripcion}</p>}
                {seleccionado.cuidados && <p><strong>Cuidados Especiales:</strong> {seleccionado.cuidados}</p>}
                <button className="boton boton-verde" onClick={() => setSeleccionado(null)} style={{ marginTop: "2rem" }}>← Volver</button>
              </div>
            ) : (
              <>
                <div className="titulo-seccion"><h2>Menú Principal - Catálogo de Cultivos</h2></div>
                <input className="campo buscador" type="search" placeholder="Buscar cultivo..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
                <div className="filtros">
                  {["Todos", "Cereal", "Hortaliza", "Tubérculo", "Frutal"].map((op) => (
                    <button key={op} className={`boton boton-pequeno ${filtro === op ? "boton-activo" : "boton-filtro"}`} onClick={() => setFiltro(op)}>{op}</button>
                  ))}
                </div>
                {visibles.length === 0 ? (
                  <div className="panel" style={{ textAlign: "center", padding: "2rem" }}><p>No hay cultivos registrados.</p></div>
                ) : (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1.25rem" }}>
                    {visibles.map((c) => (
                      <div key={c.id} className="panel" style={{ textAlign: "center", cursor: "pointer", padding: "1.5rem" }} onClick={() => setSeleccionado(c)}>
                        {c.imagen_url && <img src={c.imagen_url} alt={c.nombre} style={{ width: "100%", height: "130px", objectFit: "cover", borderRadius: "6px", marginBottom: "0.75rem" }} />}
                        <h3 style={{ margin: "0 0 0.5rem 0" }}>{c.nombre}</h3>
                        <span className="insignia">{c.tipo}</span>
                        <p style={{ fontSize: "0.85rem", color: "#666", marginTop: "0.5rem" }}>Cosecha: {c.tiempo_cosecha_dias} días</p>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </section>
        )}

        {pestanaActual === "usuarios" && (
          <section className="panel">
            <h2>Gestión de Usuarios</h2>
            <p>Apartado para registro, consulta (select) y actualización (update) de credenciales de acceso al sistema.</p>
          </section>
        )}

        {pestanaActual === "cultivos" && (
          <section>
            <div className="titulo-seccion"><h2>Administración de Cultivos</h2></div>
            {!isReadOnly && (
              <>
                <button className="boton boton-verde" onClick={() => { setAdministrar(!administrar); if (!administrar) setEditando(null); }} style={{ marginBottom: "1.5rem" }}>
                  {administrar ? "Ocultar Formulario" : "Agregar Un Nuevo Cultivo"}
                </button>
                {administrar && (
                  <form className="panel" onSubmit={guardarCultivo} style={{ marginBottom: "2rem" }}>
                    <h3>{editando !== null ? "Modificar" : "Nuevo"} Cultivo</h3>
                    <input className="campo" placeholder="Nombre" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required />
                    <input className="campo" placeholder="Tipo (ej. Hortaliza)" value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })} required />
                    <input className="campo" type="number" placeholder="Tiempo de cosecha (días)" value={form.tiempo_cosecha_dias} onChange={(e) => setForm({ ...form, tiempo_cosecha_dias: e.target.value })} required />
                    <input className="campo" placeholder="Clima ideal" value={form.clima_ideal} onChange={(e) => setForm({ ...form, clima_ideal: e.target.value })} required />
                    <input className="campo" placeholder="Temperatura ideal" value={form.temperatura_ideal} onChange={(e) => setForm({ ...form, temperatura_ideal: e.target.value })} />
                    <input className="campo" placeholder="Agua requerida" value={form.agua_requerida} onChange={(e) => setForm({ ...form, agua_requerida: e.target.value })} />
                    <textarea className="campo" placeholder="Descripción detallada" value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
                    <textarea className="campo" placeholder="Cuidados especiales" value={form.cuidados} onChange={(e) => setForm({ ...form, cuidados: e.target.value })} />
                    <input className="campo" placeholder="URL de la imagen" value={form.imagen_url} onChange={(e) => setForm({ ...form, imagen_url: e.target.value })} />
                    <button className="boton boton-verde" type="submit" style={{ marginTop: "1rem" }}>Guardar</button>
                  </form>
                )}
              </>
            )}
            <table className="tabla">
              <thead><tr><th>Cultivo</th><th>Tipo</th><th>Cosecha (Días)</th><th>Clima Ideal</th>{!isReadOnly && <th>Acciones</th>}</tr></thead>
              <tbody>
                {cultivos.map((c) => (
                  <tr key={c.id}>
                    <td>{c.nombre}</td>
                    <td><span className="insignia">{c.tipo}</span></td>
                    <td>{c.tiempo_cosecha_dias} días</td>
                    <td>{c.clima_ideal}</td>
                    {!isReadOnly && (
                      <td>
                        <button className="boton boton-verde boton-pequeno" onClick={() => { setAdministrar(true); setEditando(c.id); setForm(c); }}>Editar</button>
                        <button className="boton boton-peligro boton-pequeno" onClick={() => eliminarCultivo(c.id)} style={{ marginLeft: "0.5rem" }}>Cosechar / Eliminar</button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {pestanaActual === "gastos" && (
          <section>
            <h2>Control de Gastos e Insumos</h2>
            {cultivos.length === 0 ? <p>Agrega cultivos primero.</p> : (
              <form className="panel" onSubmit={calcularInversion} style={{ maxWidth: "600px", padding: "2rem", margin: "1rem auto" }}>
                <h3 style={{ marginBottom: "1rem", fontSize: "1.3rem" }}>Simulador de Inversión y Materiales</h3>
                <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>Cultivo:</label>
                <select className="campo" value={calc.cultivo} onChange={(e) => setCalc({ ...calc, cultivo: e.target.value })}>
                  {cultivos.map((c) => <option key={c.id} value={c.nombre}>{c.nombre}</option>)}
                </select>
                <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold", marginTop: "1rem" }}>Cantidad de plantas:</label>
                <input className="campo" type="number" placeholder="Cantidad" value={calc.cantidad} onChange={(e) => setCalc({ ...calc, cantidad: e.target.value })} required />
                <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold", marginTop: "1rem" }}>Costo por unidad:</label>
                <input className="campo" type="number" placeholder="Costo" value={calc.costoPlanta} onChange={(e) => setCalc({ ...calc, costoPlanta: e.target.value })} required />
                <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold", marginTop: "1rem" }}>Materiales y herramientas:</label>
                <input className="campo" type="number" placeholder="Materiales" value={calc.materiales} onChange={(e) => setCalc({ ...calc, materiales: e.target.value })} required />
                <button className="boton boton-verde" type="submit" style={{ width: "100%", marginTop: "1.5rem", padding: "0.8rem", fontSize: "1.1rem" }}>Calcular Inversión</button>
                {resultado && <div style={{ marginTop: "1.5rem", padding: "1rem", backgroundColor: "rgba(0,0,0,0.03)", borderRadius: "8px", textAlign: "center" }}><p style={{ fontSize: "1.2rem" }}><strong>Total General: ${resultado.totalGeneral}</strong></p></div>}
              </form>
            )}
          </section>
        )}

        {pestanaActual === "recoleccion" && (
          <section className="panel">
            <h2>Recolección de Productos y Ganancias</h2>
            <p>Registro de productos cosechados, volúmenes de producción y cálculo de ganancias totales asociadas a los cultivos.</p>
          </section>
        )}

        {pestanaActual === "bitacora" && (
          <section>
            <h2>Seguimiento y Bitácora de Tareas</h2>
            {!isReadOnly && (
              <form className="panel" onSubmit={guardarBitacora} style={{ marginBottom: "2rem" }}>
                <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>Cultivo:</label>
                <select className="campo" value={formBitacora.cultivo} onChange={(e) => setFormBitacora({ ...formBitacora, cultivo: e.target.value })}>
                  {cultivos.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                </select>
                <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold", marginTop: "1rem" }}>Tipo de Tarea:</label>
                <select className="campo" value={formBitacora.tipo_tarea} onChange={(e) => setFormBitacora({ ...formBitacora, tipo_tarea: e.target.value })}>
                  <option value="Riego">Riego</option>
                  <option value="Fertilizacion">Fertilización</option>
                  <option value="Plagas">Control de Plagas</option>
                </select>
                <input className="campo" placeholder="Actividad realizada" value={formBitacora.actividad} onChange={(e) => setFormBitacora({ ...formBitacora, actividad: e.target.value })} required style={{ marginTop: "1rem" }} />
                <textarea className="campo" placeholder="Observaciones" value={formBitacora.observaciones} onChange={(e) => setFormBitacora({ ...formBitacora, observaciones: e.target.value })} style={{ marginTop: "1rem" }} />
                <button className="boton boton-verde" type="submit" style={{ marginTop: "1rem" }}>Guardar en Seguimiento</button>
              </form>
            )}
            <table className="tabla">
              <thead><tr><th>Cultivo ID</th><th>Tarea</th><th>Actividad</th><th>Fecha</th><th>Observaciones</th></tr></thead>
              <tbody>
                {bitacora.map((b) => (
                  <tr key={b.id}>
                    <td>{b.cultivo}</td>
                    <td><span className="insignia">{b.tipo_tarea}</span></td>
                    <td>{b.actividad}</td>
                    <td>{b.fecha}</td>
                    <td>{b.observaciones}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {pestanaActual === "comunidad" && (
          <section className="panel">
            <h2>Beneficios a la Comunidad</h2>
            <ol>
              <li>Clima de Santa María Citendejé y uso eficiente de mallas sombra para la protección de hortalizas.</li>
              <li>Uso sustentable y optimización del agua de lluvia en la comunidad.</li>
            </ol>
          </section>
        )}

        {pestanaActual === "contacto" && (
          <section className="panel">
            <h2>Contacto y Soporte</h2>
            <p style={{ marginTop: "0.75rem" }}>
              <strong>Teléfono:</strong>{" "}
              <a href="tel:712 137 6446" style={{ color: "inherit", textDecoration: "underline" }}>
                 712 137 6446 (Llamar)
              </a>
            </p>
            <p style={{ marginTop: "0.5rem" }}>
              <a 
                href="https://wa.me/527121699822?text=Hola,%20tengo%20una%20duda%20sobre%20los%20cultivos" 
                target="_blank" 
                rel="noopener noreferrer"
                className="boton boton-verde"
                style={{ display: "inline-block", padding: "0.5rem 1rem", color: "#fff", textDecoration: "none" }}
              >
                Abrir WhatsApp de admin
              </a>
            </p>
          </section>
        )}
      </main>
    </div>
  );
}