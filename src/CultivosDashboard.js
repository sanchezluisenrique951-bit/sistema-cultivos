import React, { useEffect, useState } from "react";
import "./App.css";

const API_BASE = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "http://127.0.0.1:8000" : `http://${window.location.hostname}:8000`;

const IMAGENES = {
  Lechuga: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=500",
  Tomate: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500",
  Zanahoria: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=500",
  Espinaca: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500",
  Brócoli: "https://png.pngtree.com/background/20230610/original/pngtree-growing-broccoli-in-the-field-with-soil-picture-image_3110376.jpg",
  Calabacita: "https://thumbs.dreamstime.com/b/cultivo-de-calabaza-en-el-campo-jard%C3%ADn-todav%C3%ADa-la-vegetaci%C3%B3n-del-suelo-medio-234597000.jpg",
  Fresa: "https://www.shutterstock.com/image-photo/selective-focus-shot-juicy-ripe-600nw-2697153351.jpg",
  Cebolla: "https://bloglatam.jacto.com/wp-content/uploads/2022/04/post_thumbnail-06fcdad4c44735689558008f35c9365f-512x308.jpg",
  Rábano: "https://cdn.agroempresario.com/images/posts/1bb2dd5811c150887dfab0b4cd8a9eddd16591228c82bc55_840.jpg",
  Pimiento: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500",
  Pepino: "https://agriecuador.com/wp-content/uploads/2021/08/WhatsApp-Image-2021-05-17-at-13.41.09-768x1024.jpg",
  Ajo: "https://puntosdelasnoticias.com.ar/wp-content/uploads/2025/01/10005644008139586917179851840-1024x707.jpg",
  Papa: "https://media.istockphoto.com/id/1444452909/es/foto/papas.jpg?s=612x612&w=0&k=20&c=L1bqYLX0LiDm7DD93gV-XAG3J5DON7HCvs8pEMfJwQ4=",
  Cilantro: "https://agroproyectos.org/wp-content/uploads/2024/01/cultivo-de-cilantro-guia.jpg",
  Acelga: "https://www.jardineriaon.com/wp-content/uploads/2015/08/planta_de_acelga.jpg",
  Betabel: "https://www.jardineriaon.com/wp-content/uploads/2025/05/betabel-y-sus-beneficios.jpg",
  Col: "https://th.bing.com/th/id/R.d1c0d94e252a65951a99c4f4e31725bd?rik=MkMBD7Hh%2bEP2DQ&riu=http%3a%2f%2f3.bp.blogspot.com%2f-J_7zhl8Dyp8%2fUk40M_XE5kI%2fAAAAAAAACI4%2fCuY-61go5WM%2fs1600%2fcol4.jpg&ehk=P96GOu9rgLMOaZiStbrid4XSY4NMfcTN%2b1slIF3vDZs%3d&risl=&pid=ImgRaw&r=0",
  Perejil: "https://infoagro.com.ar/wp-content/uploads/2022/01/el-cultivo-del-perejil-3-696x434.jpg",
  Berenjena: "https://img.magnific.com/fotos-premium/proceso-cultivo-berenjena-arbusto-berenjena-campo-abierto-cultivo-organico-jardin_308548-1516.jpg?w=2000",
  Melón: "https://www.lahuertinadetoni.es/wp-content/uploads/2020/03/riegos-del-melon-768x523.jpg"
};

const CAT_MAP = {
  Tomate: "Frutal", Fresa: "Frutal", Pimiento: "Frutal", Pepino: "Frutal", Berenjena: "Frutal", Melón: "Frutal", Calabacita: "Frutal", Papa: "Tubérculo", Zanahoria: "Tubérculo", Rábano: "Tubérculo", Betabel: "Tubérculo", Cilantro: "Hierba", Perejil: "Hierba", Lechuga: "Hortaliza", Espinaca: "Hortaliza", Brócoli: "Hortaliza", Col: "Hortaliza", Acelga: "Hortaliza", Cebolla: "Hortaliza", Ajo: "Hortaliza"
};

const t = {
  es: {
    title: "Cultivos Agrícolas", readOnly: "(Modo Lectura)", catalogo: "Catálogo", cultivos: "Administración", gastos: "Calculadora", tutorial: "Tutorial", comunidad: "Comunidad", soporte: "Soporte", bitacora: "Bitácora", logout: "Cerrar sesión", back: "← Volver", search: "Buscar cultivo...", all: "Todos", harvest: "Cosecha", days: "días", adminTitle: "Administración", hideForm: "Ocultar Formulario", newCrop: "Agregar Cultivo", save: "Guardar", edit: "Editar", delete: "Eliminar", calcTitle: "Calculadora", simTitle: "Simulador de Inversión", amount: "Cantidad de plantas:", cost: "Costo por unidad:", materials: "Materiales:", calcBtn: "Calcular", total: "Total General", logTitle: "Bitácora", activity: "Actividad", obs: "Observaciones", saveLog: "Guardar",
    tutTitle: "Guía Paso a Paso: Implementación de Cultivos Verticales",
    tutIntro: "Aprende a diseñar, instalar y mantener un sistema de huerto vertical eficiente en casa:",
    tutList: [
      "Selección del espacio y luz: Ubica una zona con al menos 6 horas diarias de luz solar directa (patios, paredes orientadas al sol o azoteas protegidas).",
      "Estructura y soportes: Utiliza materiales resistentes a la humedad y peso (PVC, tarimas de madera tratada, botellas PET o estructuras metálicas modulares en cascada).",
      "Preparación del sustrato: Mezcla tierra fértil con humus de lombriz y perlita o fibra de coco para garantizar un drenaje óptimo y evitar que la tierra se compacte.",
      "Sistema de riego eficiente: Instala mangueras de goteo o un sistema superior en cascada. El agua debe regar el nivel superior y aprovecharse en los inferiores para ahorrar recurso.",
      "Siembra y trasplante: Coloca plántulas germinadas o semillas respetando la distancia adecuada entre cada contenedor según el tipo de hortaliza o hierba.",
      "Nutrición y abonado: Aplica abono orgánico o compost líquido cada 15 días para mantener los nutrientes esenciales en espacios reducidos.",
      "Monitoreo y prevención de plagas: Inspecciona regularmente el revés de las hojas. Utiliza repelentes orgánicos como puré de ajo o caléndula ante la presencia de insectos."
    ],
    commTitle: "Beneficios para Santa María Citendejé y Santiago Casandejé", commIntro: "Soluciones agrícolas y climáticas locales:", commList: [
      "Protección ante heladas: Ideal para cubrir plantas con mallas sombra contra el clima templado subhúmedo.",
      "Captación de agua de lluvia: Riego por goteo en cascada que reduce hasta un 70% el consumo de agua.",
      "Espacios pequeños: Perfecto para patios y traspatios sin necesidad de grandes terrenos.",
      "Conservación del suelo: Evita el desgaste de la tierra y reduce plagas terrestres.",
      "Economía familiar: Reduce el gasto en hortalizas y fomenta el autoconsumo."
    ], supTitle: "Soporte y Contacto", phone: "Teléfono:", wa: "Abrir WhatsApp", confirm: "¿Eliminar cultivo?", empty: "No hay registros.",
    errDel: "No se pudo eliminar (puede estar en uso en la bitácora).", errConn: "Error de conexión con el servidor."
  },
  en: {
    title: "Agricultural Crops", readOnly: "(Read-Only)", catalogo: "Catalog", cultivos: "Management", gastos: "Calculator", tutorial: "Tutorial", comunidad: "Community", soporte: "Support", bitacora: "Logbook", logout: "Log out", back: "← Back", search: "Search crop...", all: "All", harvest: "Harvest", days: "days", adminTitle: "Management", hideForm: "Hide Form", newCrop: "Add Crop", save: "Save", edit: "Edit", delete: "Delete", calcTitle: "Calculator", simTitle: "Investment Simulator", amount: "Number of plants:", cost: "Unit cost:", materials: "Materials:", calcBtn: "Calculate", total: "Grand Total", logTitle: "Logbook", activity: "Activity", obs: "Observations", saveLog: "Save",
    tutTitle: "Step-by-Step Guide: Vertical Farming Implementation",
    tutIntro: "Learn how to design, install, and maintain an efficient vertical garden system at home:",
    tutList: [
      "Location and sunlight selection: Choose an area with at least 6 hours of direct sunlight daily (patios, sun-facing walls, or protected rooftops).",
      "Structure and supports: Use moisture-resistant materials (PVC, treated wood pallets, PET bottles, or modular cascade metal structures).",
      "Substrate preparation: Mix fertile soil with earthworm humus and perlite or coconut coir to ensure optimal drainage and prevent soil compaction.",
      "Efficient irrigation system: Install drip lines or a top cascade system. Water should flow from the top tier down to lower tiers to conserve water.",
      "Sowing and transplanting: Plant seedlings or seeds respecting proper spacing between containers according to the type of crop or herb.",
      "Nutrition and fertilization: Apply organic compost or liquid fertilizer every 15 days to maintain essential nutrients in confined spaces.",
      "Monitoring and pest prevention: Regularly inspect the undersides of leaves. Use organic repellents like garlic extract or marigolds against pests."
    ],
    commTitle: "Benefits for Santa María Citendejé & Santiago Casandejé", commIntro: "Local agricultural and climatic solutions:", commList: [
      "Frost protection: Easy coverage with shade nets against local temperate climate.",
      "Rainwater harvesting: Cascade drip irrigation saving up to 70% water.",
      "Small spaces: Ideal for backyards without needing large farmlands.",
      "Soil conservation: Prevents farmland degradation and pests.",
      "Family economy: Reduces spending on produce and encourages self-consumption."
    ], supTitle: "Support & Contact", phone: "Phone:", wa: "Open WhatsApp", confirm: "Delete crop?", empty: "No records found.",
    errDel: "Could not delete (may be in use in logbook).", errConn: "Server connection error."
  }
};

const FORM_INIT = { nombre: "", tipo: "Hortaliza", tiempo_cosecha_dias: "", clima_ideal: "", descripcion: "", cuidados: "", temperatura_ideal: "", agua_requerida: "", imagen_url: "" };

export default function CultivosDashboard({ onLogout, isReadOnly = false }) {
  const [lang, setLang] = useState("es");
  const txt = t[lang];
  const [tab, setTab] = useState("catalogo");
  const [cultivos, setCultivos] = useState([]);
  const [bitacora, setBitacora] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("Todos");
  const [sel, setSel] = useState(null);
  const [admin, setAdmin] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(FORM_INIT);
  const [formBit, setFormBit] = useState({ cultivo: "", actividad: "", tipo_tarea: "Riego", observaciones: "" });
  const [calc, setCalc] = useState({ cantidad: "", costoPlanta: "", materiales: "" });
  const [resultado, setResultado] = useState(null);

  const cargar = () => {
    fetch(`${API_BASE}/api/cultivos/`).then(r => r.json()).then(setCultivos).catch(() => {});
    fetch(`${API_BASE}/api/bitacora/`).then(r => r.json()).then(setBitacora).catch(() => {});
  };

  useEffect(() => { cargar(); }, []);
  useEffect(() => { if (cultivos.length && !formBit.cultivo) setFormBit(p => ({ ...p, cultivo: cultivos[0].id })); }, [cultivos]);

  useEffect(() => {
    if (isReadOnly && tab === "cultivos") {
      setTab("catalogo");
    }
  }, [isReadOnly, tab]);

  const catDe = (c) => CAT_MAP[c.nombre] || c.tipo || "Hortaliza";
  const visibles = cultivos.filter(c => (`${c.nombre} ${c.tipo} ${c.clima_ideal}`.toLowerCase().includes(busqueda.toLowerCase())) && (filtro === "Todos" || catDe(c) === filtro));

  const guardarC = (e) => {
    e.preventDefault();
    if (isReadOnly) return;
    const url = editId !== null ? `${API_BASE}/api/cultivos/${editId}/` : `${API_BASE}/api/cultivos/`;
    fetch(url, { method: editId !== null ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) })
      .then(r => { if (r.ok) { cargar(); setForm(FORM_INIT); setEditId(null); setAdmin(false); } });
  };

  const eliminarC = (id) => {
    if (isReadOnly) return;
    if (window.confirm(txt.confirm)) {
      fetch(`${API_BASE}/api/cultivos/${id}/`, { method: "DELETE" })
        .then((r) => {
          if (r.ok || r.status === 204) {
            setCultivos((prev) => prev.filter((c) => c.id !== id));
          } else {
            alert(txt.errDel);
          }
        })
        .catch(() => alert(txt.errConn));
    }
  };

  const guardarB = (e) => {
    e.preventDefault();
    if (isReadOnly) return;
    fetch(`${API_BASE}/api/bitacora/`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(formBit) })
      .then(r => { if (r.ok) { cargar(); setFormBit(p => ({ ...p, actividad: "", observaciones: "" })); } });
  };

  return (
    <div className="sistema">
      <header className="barra">
        <a href="#inicio" className="marca" onClick={() => { setTab("catalogo"); setSel(null); }}>
          {txt.title} {isReadOnly ? txt.readOnly : ""}
        </a>
        <nav className="enlaces">
          <button onClick={() => setLang(lang === "es" ? "en" : "es")} className="boton boton-filtro boton-pequeno">
            <b>{lang === "es" ? "🇺🇸 English" : "🇲🇽 Español"}</b>
          </button>

          {[
            { k: "catalogo", l: txt.catalogo },
            ...(!isReadOnly ? [{ k: "cultivos", l: txt.cultivos }] : []),
            { k: "gastos", l: txt.gastos },
            { k: "tutorial", l: txt.tutorial },
            { k: "comunidad", l: txt.comunidad },
            { k: "soporte", l: txt.soporte },
            { k: "bitacora", l: txt.bitacora }
          ].map(p => (
            <button key={p.k} onClick={() => { setTab(p.k); setSel(null); }} className={`boton boton-pequeno ${tab === p.k ? "boton-activo" : "boton-claro"}`}>
              {p.l}
            </button>
          ))}

          {onLogout && (
            <button onClick={onLogout} className="boton boton-peligro boton-pequeno">
              {isReadOnly ? txt.back : txt.logout}
            </button>
          )}
        </nav>
      </header>

      <main className="contenido">
        {tab === "catalogo" && (
          <section>
            {sel ? (
              <div className="panel">
                <img src={IMAGENES[sel.nombre] || sel.imagen_url || "https://via.placeholder.com/400"} alt={sel.nombre} style={{ width: "100%", maxHeight: "280px", objectFit: "cover", borderRadius: "8px", marginBottom: "1.2rem" }} />
                <h1 style={{ fontSize: "2rem", margin: "0.5rem 0" }}>{sel.nombre}</h1>
                <span className="insignia">{catDe(sel)}</span>
                <p style={{ marginTop: "1rem" }}><strong>{txt.harvest}:</strong> {sel.tiempo_cosecha_dias} {txt.days}</p>
                <p><strong>Clima:</strong> {sel.clima_ideal}</p>
                {sel.descripcion && <p><strong>Descripción:</strong> {sel.descripcion}</p>}
                <button className="boton boton-verde" onClick={() => setSel(null)} style={{ marginTop: "2rem" }}>{txt.back}</button>
              </div>
            ) : (
              <>
                <input className="campo buscador" type="search" placeholder={txt.search} value={busqueda} onChange={e => setBusqueda(e.target.value)} />
                <div className="filtros">{["Todos", "Hierba", "Hortaliza", "Tubérculo", "Frutal"].map(op => <button key={op} className={`boton boton-pequeno ${filtro === op ? "boton-activo" : "boton-filtro"}`} onClick={() => setFiltro(op)}>{op === "Todos" ? txt.all : op}</button>)}</div>
                {visibles.length === 0 ? <div className="panel" style={{ textAlign: "center", padding: "2rem" }}><p>{txt.empty}</p></div> : (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1.25rem" }}>
                    {visibles.map(c => (
                      <div key={c.id} className="panel" style={{ padding: 0, textAlign: "center", cursor: "pointer" }} onClick={() => setSel(c)}>
                        <div style={{ height: "140px", backgroundColor: "#eef6f2" }}><img src={IMAGENES[c.nombre] || c.imagen_url || "https://via.placeholder.com/300"} alt={c.nombre} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
                        <div style={{ padding: "15px" }}><h3 style={{ fontSize: "18px", color: "#164e3b" }}>{c.nombre}</h3><span className="insignia">{catDe(c)}</span><p style={{ fontSize: "13px", color: "#68796e", marginTop: "8px" }}>{txt.harvest}: {c.tiempo_cosecha_dias} {txt.days}</p></div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </section>
        )}

        {tab === "cultivos" && !isReadOnly && (
          <section>
            <button className="boton boton-verde" onClick={() => { setAdmin(!admin); if (!admin) { setEditId(null); setForm(FORM_INIT); } }} style={{ marginBottom: "1.5rem" }}>{admin ? txt.hideForm : txt.newCrop}</button>
            {admin && (
              <form className="panel" onSubmit={guardarC} style={{ marginBottom: "2rem" }}>
                <h3>{editId !== null ? txt.edit : txt.newCrop}</h3>
                <input className="campo" placeholder="Nombre" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} required />
                <select className="campo" value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })}>{["Hierba", "Hortaliza", "Tubérculo", "Frutal"].map(cat => <option key={cat} value={cat}>{cat}</option>)}</select>
                <input className="campo" type="number" placeholder="Días de cosecha" value={form.tiempo_cosecha_dias} onChange={e => setForm({ ...form, tiempo_cosecha_dias: e.target.value })} required />
                <input className="campo" placeholder="Clima ideal" value={form.clima_ideal} onChange={e => setForm({ ...form, clima_ideal: e.target.value })} required />
                <textarea className="campo" placeholder="Descripción" value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} />
                <input className="campo" placeholder="URL Imagen" value={form.imagen_url} onChange={e => setForm({ ...form, imagen_url: e.target.value })} />
                <button className="boton boton-verde" type="submit">{txt.save}</button>
              </form>
            )}
            <table className="tabla">
              <thead><tr><th>Cultivo</th><th>Tipo</th><th>Cosecha</th><th>Clima</th><th>Acciones</th></tr></thead>
              <tbody>
                {cultivos.map(c => (
                  <tr key={c.id}>
                    <td>{c.nombre}</td><td><span className="insignia">{catDe(c)}</span></td><td>{c.tiempo_cosecha_dias} {txt.days}</td><td>{c.clima_ideal}</td>
                    <td>
                      <button className="boton boton-verde boton-pequeno" onClick={() => { setAdmin(true); setEditId(c.id); setForm(c); }}>{txt.edit}</button>
                      <button className="boton boton-peligro boton-pequeno" onClick={() => eliminarC(c.id)} style={{ marginLeft: ".5rem" }}>{txt.delete}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {tab === "gastos" && (
          <section>
            <form className="panel" onSubmit={e => { e.preventDefault(); setResultado(Number(calc.cantidad) * Number(calc.costoPlanta) + Number(calc.materiales)); }} style={{ maxWidth: "600px", margin: "auto" }}>
              <h3>{txt.simTitle}</h3>
              <label>{txt.amount}</label><input className="campo" type="number" value={calc.cantidad} onChange={e => setCalc({ ...calc, cantidad: e.target.value })} required />
              <label>{txt.cost}</label><input className="campo" type="number" value={calc.costoPlanta} onChange={e => setCalc({ ...calc, costoPlanta: e.target.value })} required />
              <label>{txt.materials}</label><input className="campo" type="number" value={calc.materiales} onChange={e => setCalc({ ...calc, materiales: e.target.value })} required />
              <button className="boton boton-verde" type="submit" style={{ width: "100%", marginTop: "1rem" }}>{txt.calcBtn}</button>
              {resultado !== null && <div className="resultado" style={{ textAlign: "center", marginTop: "1rem" }}><strong>{txt.total}: ${resultado}</strong></div>}
            </form>
          </section>
        )}

        {tab === "bitacora" && (
          <section>
            {!isReadOnly && (
              <form className="panel" onSubmit={guardarB} style={{ marginBottom: "2rem" }}>
                <select className="campo" value={formBit.cultivo} onChange={e => setFormBit({ ...formBit, cultivo: e.target.value })}>{cultivos.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}</select>
                <select className="campo" value={formBit.tipo_tarea} onChange={e => setFormBit({ ...formBit, tipo_tarea: e.target.value })}><option value="Riego">Riego</option><option value="Fertilizacion">Fertilización</option><option value="Plagas">Plagas</option></select>
                <input className="campo" placeholder={txt.activity} value={formBit.actividad} onChange={e => setFormBit({ ...formBit, actividad: e.target.value })} required />
                <textarea className="campo" placeholder={txt.obs} value={formBit.observaciones} onChange={e => setFormBit({ ...formBit, observaciones: e.target.value })} />
                <button className="boton boton-verde" type="submit">{txt.saveLog}</button>
              </form>
            )}
            <table className="tabla">
              <thead><tr><th>ID</th><th>Tarea</th><th>Actividad</th><th>Fecha</th><th>Obs</th></tr></thead>
              <tbody>{bitacora.map(b => (<tr key={b.id}><td>{b.cultivo}</td><td><span className="insignia">{b.tipo_tarea}</span></td><td>{b.actividad}</td><td>{b.fecha}</td><td>{b.observaciones}</td></tr>))}</tbody>
            </table>
          </section>
        )}

        {tab === "tutorial" && (
          <section className="panel">
            <h2 style={{ color: "#164e3b", marginBottom: "0.5rem" }}>{txt.tutTitle}</h2>
            <p style={{ color: "#68796e", marginBottom: "1.25rem", fontSize: "0.95rem" }}>{txt.tutIntro}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: ".8rem" }}>
              {txt.tutList.map((item, index) => {
                const [title, desc] = item.split(": ");
                return (
                  <div key={index} style={{ background: "#eff8e6", padding: "12px 16px", borderRadius: "10px", borderLeft: "4px solid #164e3b" }}>
                    <strong style={{ color: "#164e3b", display: "block", marginBottom: "4px" }}>{index + 1}. {title}:</strong>
                    <span style={{ color: "#20352b", fontSize: "0.9rem", lineHeight: "1.5" }}>{desc}</span>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {tab === "comunidad" && (
          <section className="panel">
            <h2>{txt.commTitle}</h2><p style={{ color: "#68796e", marginBottom: "1rem" }}>{txt.commIntro}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: ".8rem" }}>{txt.commList.map((b, i) => { const [tit, desc] = b.includes(":") ? b.split(": ") : [b, ""]; return (<div key={i} style={{ background: "#eff8e6", padding: "12px", borderRadius: "8px", borderLeft: "4px solid #164e3b" }}><strong>{i + 1}. {tit}:</strong> {desc}</div>); })}</div>
          </section>
        )}

        {tab === "soporte" && (
          <section className="panel">
            <h2>{txt.supTitle}</h2>
            <p style={{ margin: "1rem 0" }}><strong>{txt.phone}</strong> <a href="tel:7121376446" style={{ color: "#164e3b" }}>712 137 6446</a></p>
            <a href="https://wa.me/527121699822?text=Hola" target="_blank" rel="noreferrer" className="boton boton-verde">{txt.wa}</a>
          </section>
        )}
      </main>
    </div>
  );
}