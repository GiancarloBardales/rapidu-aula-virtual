"use client";
import { useMemo, useState } from "react";
import Topbar from "../../../components/Topbar.jsx";
import Link from "next/link";

export default function EvaluationsClient({ evals }){
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => {
    const t = search.trim().toLowerCase();
    if(!t) return evals;
    return evals.filter(e =>
      e.title.toLowerCase().includes(t) ||
      e.type.toLowerCase().includes(t) ||
      e.courseTitle.toLowerCase().includes(t)
    );
  }, [evals, search]);

  return (
    <>
      <Topbar title="Evaluaciones" subtitle="Quizzes y exámenes por curso." searchValue={search} onSearchChange={setSearch} />
      <section className="glass card" style={{ borderRadius:18 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", gap:10 }}>
          <h2 className="h2">Lista</h2>
          <span className="chip">{filtered.length} evaluaciones</span>
        </div>
        <p className="small" style={{ marginTop:6 }}>Incluye # preguntas, tiempo y nota mínima.</p>
        <hr className="hr" />
        <div className="list">
          {filtered.map(ev => (
            <div key={ev.id} className="tile" style={{ borderRadius:18 }}>
              <div style={{ display:"flex", justifyContent:"space-between", gap:10, alignItems:"baseline", flexWrap:"wrap" }}>
                <div>
                  <div className="h2">{ev.title}</div>
                  <div className="small" style={{ marginTop:6 }}>
                    Curso: <Link className="chip" href={`/courses/${ev.courseSlug}`}>{ev.courseTitle}</Link>
                  </div>
                </div>
                <span className="chip">{ev.type}</span>
              </div>

              <div className="small" style={{ marginTop:10, display:"flex", gap:12, flexWrap:"wrap" }}>
                <span>Preguntas: <b>{ev.questionCount}</b></span>
                <span>Tiempo: <b>{ev.timeLimit}</b></span>
                <span>Nota mínima: <b>{ev.passingScore}%</b></span>
              </div>

              <div style={{ marginTop:12, display:"flex", gap:10, flexWrap:"wrap" }}>
                <button className="btnGhost" onClick={() => alert("Demo: iniciar evaluación / intento.")}>Iniciar</button>
                <button className="btnGhost" onClick={() => alert("Demo: ver intentos / resultados.")}>Resultados</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
