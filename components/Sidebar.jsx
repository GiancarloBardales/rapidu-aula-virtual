"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./icons.jsx";
import { loadProfile } from "./profileStore.js";
import { useEffect, useState } from "react";

const nav = [
  { href: "/dashboard", label: "Inicio", icon: "grid" },
  { href: "/courses", label: "Mis cursos", icon: "book" },
  { href: "/evaluations", label: "Evaluaciones", icon: "check" },
  { href: "/resources", label: "Recursos", icon: "folder" },
  { href: "/profile", label: "Perfil", icon: "user" },
];

export default function Sidebar(){
  const pathname = usePathname();
  const [p, setP] = useState({ name:"Armando Paredes", email:"armando.paredes@rapidu.com" });

  useEffect(() => { setP(loadProfile()); }, []);
  const initials = (p.name || "R").split(" ").map(s => s[0]).slice(0,2).join("").toUpperCase();

  return (
    <aside className="sidebar glass">
      <div className="brand">
        <div className="brandDot" />
        <div>
          <div className="brandTitle">Rapidu</div>
          <div className="brandSub">Aula Virtual</div>
        </div>
      </div>

      <nav className="nav" aria-label="Navegación principal">
        {nav.map(item => (
          <Link key={item.href} href={item.href} data-active={pathname === item.href || pathname.startsWith(item.href + "/")}>
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebarFooter">
        <div className="avatar" aria-hidden>{initials}</div>
        <div>
          <div className="sidebarFooterName">{p.name}</div>
          <div className="sidebarFooterEmail">{p.email}</div>
        </div>
      </div>
    </aside>
  );
}
