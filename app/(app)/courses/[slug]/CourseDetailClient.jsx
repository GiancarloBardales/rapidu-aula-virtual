"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { loadCourseProgress, toggleLesson, saveCourseProgress, computeProgressPercent } from "../../../../components/progressStore.js";
import { Icon } from "../../../../components/icons.jsx";

function flattenLessons(course){
  const out = [];
  for(const m of (course.modules || [])){
    for(const l of (m.lessons || [])){
      out.push({ ...l, moduleTitle: m.title });
    }
  }
  return out;
}

export default function CourseDetailClient({ course }){
  const [progress, setProgress] = useState({ completedLessonIds: [], completedAt: null });
  const [toast, setToast] = useState("");

  const lessons = useMemo(() => flattenLessons(course), [course]);
  const stats = useMemo(() => computeProgressPercent(course, progress), [course, progress]);

  useEffect(() => {
    const p = loadCourseProgress(course.slug);
    setProgress(p);
  }, [course.slug]);

  function setCompleteIfNeeded(nextProgress){
    const nextStats = computeProgressPercent(course, nextProgress);
    if(nextStats.percent === 100 && !nextProgress.completedAt){
      const stamped = { ...nextProgress, completedAt: new Date().toISOString() };
      saveCourseProgress(course.slug, stamped);
      setToast("🎉 Curso completado. Certificado habilitado.");
      return stamped;
    }
    if(nextStats.percent < 100 && nextProgress.completedAt){
      const cleared = { ...nextProgress, completedAt: null };
      saveCourseProgress(course.slug, cleared);
      return cleared;
    }
    return nextProgress;
  }

  function onToggle(lessonId){
    const next = toggleLesson(course.slug, lessonId);
    const stamped = setCompleteIfNeeded(next);
    setProgress(stamped);
    setToast("Progreso actualizado.");
    window.clearTimeout(window.__rapidu_toast);
    window.__rapidu_toast = window.setTimeout(() => setToast(""), 1200);
  }

  const certEnabled = stats.percent === 100;

  return (
    <div className="glass card" style={{ borderRadius:18 }}>
      <div style={{ display:"flex", justifyContent:"space-between", gap:10, flexWrap:"wrap", alignItems:"baseline" }}>
        <div>
          <div className="h2">{course.title}</div>
          <div className="small" style={{ marginTop: 6 }}>
            {course.category} • {course.level} • Duración: <b>{course.duration}</b> • Profesor: <b>{course.instructor}</b> • ★ {course.rating}
          </div>
        </div>
        <div style={{ display:"flex", gap:10, alignItems:"center", flexWrap:"wrap" }}>
          <Link className="chip" href="/courses">← Mis cursos</Link>
          <Link className={"chip " + (certEnabled ? "badgeGood" : "badgeWarn")} href={certEnabled ? `/certificate/${course.slug}` : "#"} aria-disabled={!certEnabled} onClick={(e)=>{ if(!certEnabled){ e.preventDefault(); alert("Completa el 100% del curso para habilitar el certificado."); }}}>
            <Icon name="award" /> Certificado
          </Link>
        </div>
      </div>

      <hr className="hr" />

      <div className="grid2">
        <div className="tile" style={{ borderRadius:18 }}>
          <div className="tileLabel">Progreso</div>
          <div style={{ marginTop:10 }} className="progressWrap">
            <div className="progressBar" aria-label="Barra de progreso">
              <div className="progressFill" style={{ width: `${stats.percent}%` }} />
            </div>
            <div className="chip">{stats.percent}%</div>
          </div>
          <div className="small" style={{ marginTop:10 }}>
            {stats.done} / {stats.total} lecciones completadas
            {progress.completedAt ? <> • Completado: <b>{new Date(progress.completedAt).toLocaleDateString()}</b></> : null}
          </div>

          <hr className="hr" />

          <div className="h3">Objetivos de aprendizaje</div>
          <div style={{ marginTop:10, display:"grid", gap:8 }}>
            {(course.learningOutcomes || []).map((x, i) => (
              <div key={i} className="chip">✓ {x}</div>
            ))}
          </div>
        </div>

        <div className="tile" style={{ borderRadius:18 }}>
          <div className="tileLabel">Evaluaciones del curso</div>
          <div style={{ marginTop:10, display:"grid", gap:10 }}>
            {(course.evaluations || []).map(ev => (
              <div key={ev.id} className="lessonRow">
                <div className="lessonLeft">
                  <div className="checkbox" data-checked="false" aria-hidden style={{ cursor:"default" }}>
                    <span style={{ fontWeight:900 }}>{ev.type === "Examen" ? "E" : "Q"}</span>
                  </div>
                  <div>
                    <div className="lessonTitle">{ev.title}</div>
                    <div className="lessonDesc">
                      Preguntas: <b>{ev.questionCount}</b> • Tiempo: <b>{ev.timeLimit}</b> • Nota mínima: <b>{ev.passingScore}%</b>
                    </div>
                  </div>
                </div>
                <button className="btnGhost" onClick={()=>alert("Demo: aquí iría el intento de evaluación.")}>Abrir</button>
              </div>
            ))}
          </div>

          <hr className="hr" />

          <div className="tileLabel">Recursos</div>
          <div style={{ marginTop:10, display:"grid", gap:10 }}>
            {(course.resources || []).map((r, i) => (
              <div key={i} className="lessonRow">
                <div className="lessonLeft">
                  <div className="checkbox" data-checked="false" aria-hidden style={{ cursor:"default" }}>
                    <span style={{ fontWeight:900 }}>R</span>
                  </div>
                  <div>
                    <div className="lessonTitle">{r.title}</div>
                    <div className="lessonDesc">{r.type} • {r.note || "—"}</div>
                  </div>
                </div>
                <button className="btnGhost" onClick={()=>alert("Demo: descargar/abrir recurso.")}>Abrir</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr className="hr" />

      <div className="h2" style={{ marginBottom:10 }}>Lecciones</div>
      <div className="list">
        {lessons.map((l) => {
          const checked = (progress.completedLessonIds || []).includes(l.id);
          return (
            <div key={l.id} className="lessonRow">
              <div className="lessonLeft">
                <div className="checkbox" data-checked={checked} onClick={() => onToggle(l.id)} role="checkbox" aria-checked={checked} tabIndex={0}
                  onKeyDown={(e)=>{ if(e.key === "Enter" || e.key === " "){ e.preventDefault(); onToggle(l.id); }}}>
                  {checked ? "✓" : ""}
                </div>
                <div>
                  <div className="lessonTitle">{l.title}</div>
                  <div className="lessonDesc">{l.moduleTitle} • {l.minutes} min • {l.description}</div>
                </div>
              </div>
              <button className="btnGhost" onClick={()=>alert("Demo: abrir contenido detallado de la lección.")}>Abrir</button>
            </div>
          );
        })}
      </div>

      {toast ? (
        <div className="chip" style={{ marginTop:12, width:"fit-content" }}>{toast}</div>
      ) : null}
    </div>
  );
}
