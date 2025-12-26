"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { loadProfile } from "../../../../components/profileStore.js";
import { loadCourseProgress, computeProgressPercent } from "../../../../components/progressStore.js";

function formatDate(d){
  try{ return new Date(d).toLocaleDateString(); } catch { return ""; }
}

export default function CertificateClient({ course }){
  const [profile, setProfile] = useState({ name:"Armando Paredes" });
  const [progress, setProgress] = useState({ completedLessonIds: [], completedAt: null });

  useEffect(() => {
    setProfile(loadProfile());
    if(course?.slug) setProgress(loadCourseProgress(course.slug));
  }, [course?.slug]);

  const stats = useMemo(() => computeProgressPercent(course, progress), [course, progress]);
  const eligible = course && stats.percent === 100;

  function onPrint(){ window.print(); }

  if(!course){
    return (
      <div className="glass card" style={{ borderRadius:18 }}>
        <div className="h2">Curso no encontrado</div>
        <p className="small" style={{ marginTop:6 }}>Vuelve a cursos.</p>
        <hr className="hr" />
        <Link className="chip" href="/courses">← Mis cursos</Link>
      </div>
    );
  }

  if(!eligible){
    return (
      <div className="glass card" style={{ borderRadius:18 }}>
        <div className="h2">Certificado no disponible</div>
        <p className="small" style={{ marginTop:6 }}>
          Completa el 100% del curso para habilitar el certificado. Progreso actual: <b>{stats.percent}%</b>.
        </p>
        <hr className="hr" />
        <Link className="chip" href={`/courses/${course.slug}`}>Volver al curso</Link>
      </div>
    );
  }

  const completedDate = progress.completedAt || new Date().toISOString();
  const code = `RPD-${course.slug.toUpperCase()}-${String(new Date(completedDate).getTime()).slice(-6)}`;

  return (
    <>
      <div className="glass card" style={{ borderRadius:18, marginBottom:12, display:"flex", justifyContent:"space-between", gap:10, flexWrap:"wrap", alignItems:"center" }}>
        <div>
          <div className="h2">Certificado de finalización</div>
          <div className="small" style={{ marginTop:6 }}>Imprime o guarda como PDF desde el navegador.</div>
        </div>
        <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
          <button className="btn" onClick={onPrint}>Imprimir / Guardar PDF</button>
          <Link className="btnGhost" href={`/courses/${course.slug}`}>Volver</Link>
        </div>
      </div>

      <div className="glass card" style={{ borderRadius:18, padding:0, overflow:"hidden" }}>
        <div id="cert" style={{
          padding: 32,
          background: "linear-gradient(180deg, rgba(255,255,255,.08), rgba(255,255,255,.03))",
          borderRadius: 18,
          border: "1px solid rgba(255,255,255,.10)"
        }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap:10, flexWrap:"wrap" }}>
            <div>
              <div style={{ fontWeight:900, letterSpacing:"-.2px", fontSize:18 }}>RAPIDU</div>
              <div className="small">rapidu.com • Aula Virtual</div>
            </div>
            <div className="chip badgeGood">Certificado</div>
          </div>

          <hr className="hr" />

          <div style={{ textAlign:"center", padding:"18px 0 6px" }}>
            <div style={{ fontSize:28, fontWeight:900, letterSpacing:"-.4px" }}>CERTIFICADO DE COMPLETADO</div>
            <div className="small" style={{ marginTop:8 }}>Se certifica que</div>
            <div style={{ marginTop:10, fontSize:22, fontWeight:900 }}>{profile.name}</div>
            <div className="small" style={{ marginTop:10 }}>ha completado satisfactoriamente el curso</div>
            <div style={{ marginTop:10, fontSize:18, fontWeight:850 }}>{course.title}</div>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginTop:18 }}>
            <div className="tile" style={{ borderRadius:18 }}>
              <div className="tileLabel">Detalles</div>
              <div className="small" style={{ marginTop:10, display:"grid", gap:6 }}>
                <div>Duración del curso: <b>{course.duration}</b></div>
                <div>Profesor: <b>{course.instructor}</b></div>
                <div>Fecha de completado: <b>{formatDate(completedDate)}</b></div>
              </div>
            </div>
            <div className="tile" style={{ borderRadius:18 }}>
              <div className="tileLabel">Validación</div>
              <div className="small" style={{ marginTop:10, display:"grid", gap:6 }}>
                <div>Código: <b>{code}</b></div>
                <div>Progreso: <b>{stats.percent}%</b></div>
                <div>Lecciones: <b>{stats.done}/{stats.total}</b></div>
              </div>
            </div>
          </div>

          <div style={{ display:"flex", justifyContent:"space-between", gap:12, marginTop:18, flexWrap:"wrap" }}>
            <div className="small">Firma (demo): ____________________</div>
            <div className="small">Sello (demo): ____________________</div>
          </div>

          <div className="small" style={{ marginTop:14, opacity:.9 }}>
            Nota: Demo. En producción: firma digital + validación backend.
          </div>
        </div>
      </div>

      <style jsx global>{`
        @media print {
          body { background: #fff !important; color:#111 !important; }
          .container { padding: 0 !important; max-width: none !important; }
          .appShell { grid-template-columns: 1fr !important; }
          .sidebar, .topbar, button, a.btnGhost, a.chip { display:none !important; }
          .main { border: 0 !important; box-shadow:none !important; background: transparent !important; }
          #cert { border: 1px solid #ddd !important; }
        }
      `}</style>
    </>
  );
}
