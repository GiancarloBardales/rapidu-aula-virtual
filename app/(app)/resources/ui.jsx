"use client";
import { useMemo, useState } from "react";
import Topbar from "../../../components/Topbar.jsx";
import Link from "next/link";

export default function ResourcesClient({ resources }){
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => {
    const t = search.trim().toLowerCase();
    if(!t) return resources;
    return resources.filter(r =>
      (r.title || "").toLowerCase().includes(t) ||
      (r.type || "").toLowerCase().includes(t) ||
      (r.courseTitle || "").toLowerCase().includes(t)
    );
  }, [resources, search]);

  return (
    <>
      <Topbar title="Recursos" subtitle="Biblioteca por curso." searchValue={search} onSearchChange={setSearch} />
      <section className="glass card" style={{ borderRadius:18 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", gap:10 }}>
          <h2 className="h2">Biblioteca</h2>
          <span className="chip">{filtered.length} recursos</span>
        </div>
        <p className="small" style={{ marginTop:6 }}>Mock demo: luego subes PDFs/archivos reales.</p>
        <hr className="hr" />
        <div className="tiles">
          {filtered.map((r, idx) => (
            <div key={idx} className="tile">
              <div className="tileLabel">{r.type} • {r.courseTitle}</div>
              <div className="h2" style={{ marginTop:8 }}>{r.title}</div>
              <div className="tileHint" style={{ marginTop:10 }}>{r.note || "—"}</div>
              <div style={{ marginTop:12, display:"flex", gap:10, flexWrap:"wrap" }}>
                <button className="btnGhost" onClick={()=>alert("Demo: abrir/descargar recurso.")}>Abrir</button>
                <Link className="btnGhost" href={`/courses/${r.courseSlug}`}>Ir al curso</Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
