"use client";
import { Icon } from "./icons.jsx";

export default function Topbar({ title, subtitle, searchValue, onSearchChange, right }){
  return (
    <div className="topbar glass">
      <div>
        <div className="h2">{title}</div>
        {subtitle ? <div className="small" style={{ marginTop:4 }}>{subtitle}</div> : null}
      </div>

      <div className="searchWrap">
        <div className="search" role="search">
          <Icon name="search" />
          <input value={searchValue || ""} onChange={(e)=>onSearchChange?.(e.target.value)} placeholder="Buscar…" />
          <span className="chip"><span className="kbd">Ctrl</span> <span className="kbd">K</span></span>
        </div>
        <div className="actions">
          <button className="iconBtn" title="Notificaciones" aria-label="Notificaciones"><Icon name="bell" /></button>
          {right}
        </div>
      </div>
    </div>
  );
}
