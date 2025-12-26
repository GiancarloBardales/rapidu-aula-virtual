"use client";
import { useMemo, useState } from "react";
import Topbar from "../../../components/Topbar.jsx";
import CourseList from "../../../components/CourseList.jsx";
import { loadAllProgress, computeProgressPercent } from "../../../components/progressStore.js";

function overallStats(courses){
  const all = loadAllProgress();
  let done = 0, total = 0, completedCourses = 0;
  for(const c of courses){
    const p = all[c.slug] || { completedLessonIds: [] };
    const s = computeProgressPercent(c, p);
    total += s.total;
    done += s.done;
    if(s.percent === 100) completedCourses += 1;
  }
  const pct = total === 0 ? 0 : Math.round((done/total)*100);
  return { done, total, pct, completedCourses };
}

export default function DashboardClient({ courses, evals, resources }){
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => {
    const t = search.trim().toLowerCase();
    if(!t) return courses;
    return courses.filter(c =>
      c.title.toLowerCase().includes(t) ||
      c.description.toLowerCase().includes(t) ||
      c.category.toLowerCase().includes(t) ||
      c.instructor.toLowerCase().includes(t)
    );
  }, [courses, search]);

  const stats = useMemo(() => overallStats(courses), [courses]);

  return (
    <>
      <Topbar
        title="Inicio"
        subtitle="Aula Virtual: progreso, evaluaciones y certificados."
        searchValue={search}
        onSearchChange={setSearch}
      />

      <div className="grid2">
        <section className="glass card" style={{ borderRadius:18 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", gap:10 }}>
            <h2 className="h2">Mis cursos</h2>
            <span className="chip">{filtered.length} visibles</span>
          </div>
          <p className="small" style={{ marginTop: 6 }}>
            Cada curso incluye duración, profesor, módulos, evaluaciones y certificado al 100%.
          </p>
          <hr className="hr" />
          <CourseList courses={filtered} />
        </section>

        <aside className="glass card" style={{ borderRadius:18 }}>
          <h2 className="h2">Resumen</h2>
          <p className="small" style={{ marginTop: 6 }}>
            Progreso global basado en lecciones completadas.
          </p>

          <div className="tiles" style={{ marginTop: 12 }}>
            <div className="tile">
              <div className="tileLabel">Progreso</div>
              <div className="tileValue">{stats.pct}%</div>
              <div className="tileHint">{stats.done} / {stats.total} lecciones</div>
            </div>
            <div className="tile">
              <div className="tileLabel">Cursos completados</div>
              <div className="tileValue">{stats.completedCourses}</div>
              <div className="tileHint">Certificados disponibles</div>
            </div>
            <div className="tile">
              <div className="tileLabel">Evaluaciones</div>
              <div className="tileValue">{evals.length}</div>
              <div className="tileHint">Quiz + Examen final</div>
            </div>
          </div>

          <hr className="hr" />
          <div className="small">Recursos disponibles: <b>{resources.length}</b></div>
        </aside>
      </div>
    </>
  );
}
