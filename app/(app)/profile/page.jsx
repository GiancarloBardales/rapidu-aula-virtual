"use client";
import { useEffect, useState } from "react";
import Topbar from "../../../components/Topbar.jsx";
import { defaultProfile, loadProfile, saveProfile } from "../../../components/profileStore.js";
import { useRouter } from "next/navigation";

export default function ProfilePage(){
  const router = useRouter();
  const [p, setP] = useState(defaultProfile());
  const [saved, setSaved] = useState(false);

  useEffect(() => { setP(loadProfile()); }, []);
  function update(k, v){ setSaved(false); setP(prev => ({ ...prev, [k]: v })); }
  function onSave(){ saveProfile(p); setSaved(true); }

  async function logout(){
    await fetch("/api/auth/logout", { method:"POST" }).catch(()=>{});
    router.push("/login");
  }

  return (
    <>
      <Topbar title="Perfil" subtitle="Edita tu información (se guarda en el navegador)." />
      <section className="glass card" style={{ borderRadius:18 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", gap:10 }}>
          <h2 className="h2">Cuenta</h2>
          {saved ? <span className="chip badgeGood">Guardado</span> : <span className="chip">Local</span>}
        </div>
        <p className="small" style={{ marginTop:6 }}>El nombre se usa en certificados.</p>
        <hr className="hr" />

        <div className="grid2">
          <div className="tile" style={{ borderRadius:18 }}>
            <div className="tileLabel">Datos</div>
            <div style={{ display:"grid", gap:10, marginTop:10 }}>
              <label>
                <div className="small" style={{ marginBottom:6 }}>Nombre</div>
                <input className="input" value={p.name} onChange={(e)=>update("name", e.target.value)} />
              </label>
              <label>
                <div className="small" style={{ marginBottom:6 }}>Email</div>
                <input className="input" value={p.email} onChange={(e)=>update("email", e.target.value)} />
              </label>
              <label>
                <div className="small" style={{ marginBottom:6 }}>Rol</div>
                <input className="input" value={p.role} onChange={(e)=>update("role", e.target.value)} />
              </label>
              <label>
                <div className="small" style={{ marginBottom:6 }}>Bio</div>
                <textarea className="input" rows={4} value={p.bio} onChange={(e)=>update("bio", e.target.value)} />
              </label>

              <div style={{ display:"flex", gap:10, marginTop:4, flexWrap:"wrap" }}>
                <button className="btn" onClick={onSave}>Guardar cambios</button>
                <button className="btnGhost" onClick={()=>{ setP(defaultProfile()); setSaved(false); }}>Restaurar</button>
                <button className="btnGhost" onClick={logout}>Cerrar sesión</button>
              </div>
            </div>
          </div>

          <div className="tile" style={{ borderRadius:18 }}>
            <div className="tileLabel">Notas</div>
            <div className="tileValue" style={{ fontSize:18, marginTop:8 }}>Rapidu PRO Demo</div>
            <div className="tileHint">
              Próximo paso: usuarios reales + base de datos + certificados firmados.
            </div>
            <hr className="hr" />
            <div className="small">
              Progreso en <span className="kbd">LocalStorage</span>.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
