"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage(){
  const router = useRouter();
  const sp = useSearchParams();
  const next = sp.get("next") || "/dashboard";

  const [email, setEmail] = useState("armando.paredes@rapidu.com");
  const [password, setPassword] = useState("demo123");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function onSubmit(e){
    e.preventDefault();
    setErr("");
    setBusy(true);
    try{
      const r = await fetch("/api/auth/login", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ email, password })
      });
      const j = await r.json();
      if(!r.ok) throw new Error(j?.message || "No se pudo iniciar sesión");
      router.push(next);
    }catch(ex){
      setErr(String(ex?.message || ex));
    }finally{
      setBusy(false);
    }
  }

  return (
    <div className="container" style={{ display:"grid", placeItems:"center", minHeight:"100vh" }}>
      <div className="glass card" style={{ width:"min(980px, 100%)", display:"grid", gridTemplateColumns:"1.05fr .95fr", gap:14, padding:16, borderRadius:24 }}>
        <div className="glass card" style={{ borderRadius:20, padding:18, background:"linear-gradient(180deg, rgba(255,255,255,.10), rgba(255,255,255,.04))" }}>
          <h1 className="h1">Rapidu</h1>
          <p className="p" style={{ marginTop: 8 }}>
            Aula Virtual de ofimática con contenido <b>100% propio</b>. Incluye progreso, evaluaciones y certificados.
          </p>

          <hr className="hr" />

          <div className="tiles">
            <div className="tile">
              <div className="tileLabel">Usuario</div>
              <div className="tileValue" style={{ fontSize:18 }}>Armando Paredes</div>
              <div className="tileHint">armando.paredes@rapidu.com</div>
            </div>
            <div className="tile">
              <div className="tileLabel">Evaluaciones</div>
              <div className="tileValue">Quizzes + Examen final</div>
              <div className="tileHint">Incluye # preguntas y tiempo</div>
            </div>
            <div className="tile">
              <div className="tileLabel">Certificados</div>
              <div className="tileValue">Imprimibles</div>
              <div className="tileHint">Se habilitan al 100%</div>
            </div>
          </div>

          <div className="small" style={{ marginTop: 14 }}>
            Dominio objetivo: <span className="kbd">rapidu.com</span>
          </div>
        </div>

        <div className="glass card" style={{ borderRadius:20, padding:18 }}>
          <div className="h2">Iniciar sesión</div>
          <p className="small" style={{ marginTop: 6 }}>
            Demo con cookie <span className="kbd">rapidu_session</span>.
          </p>

          <form onSubmit={onSubmit} style={{ marginTop: 14, display:"grid", gap:10 }}>
            <label>
              <div className="small" style={{ marginBottom:6 }}>Email</div>
              <input className="input" value={email} onChange={(e)=>setEmail(e.target.value)} />
            </label>
            <label>
              <div className="small" style={{ marginBottom:6 }}>Password</div>
              <input className="input" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
            </label>

            {err ? (
              <div className="chip" style={{ borderColor:"rgba(251,113,133,.45)", background:"rgba(251,113,133,.08)", color:"rgba(244,247,255,.9)" }}>
                {err}
              </div>
            ) : null}

            <div style={{ display:"flex", gap:10, alignItems:"center", marginTop: 4 }}>
              <button className="btn" disabled={busy}>{busy ? "Entrando..." : "Entrar"}</button>
              <button type="button" className="btnGhost" onClick={()=>{ setEmail("armando.paredes@rapidu.com"); setPassword("demo123"); setErr(""); }}>
                Usar demo
              </button>
            </div>
          </form>

          <hr className="hr" />
          <div className="small">
            Tip: los cursos se editan en <span className="kbd">data/courses.json</span>.
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 920px){
          div[style*="grid-template-columns"]{ grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
