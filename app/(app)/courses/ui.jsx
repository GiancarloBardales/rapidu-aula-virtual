"use client";
import { useMemo, useState } from "react";
import Topbar from "../../../components/Topbar.jsx";
import CourseList from "../../../components/CourseList.jsx";

export default function CoursesClient({ courses }){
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

  return (
    <>
      <Topbar title="Mis cursos" subtitle="Catálogo propio de Rapidu." searchValue={search} onSearchChange={setSearch} />
      <section className="glass card" style={{ borderRadius:18 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", gap:10 }}>
          <h2 className="h2">Cursos</h2>
          <span className="chip">{filtered.length} / {courses.length}</span>
        </div>
        <p className="small" style={{ marginTop: 6 }}>
          Edita contenido en <span className="kbd">data/courses.json</span>.
        </p>
        <hr className="hr" />
        <CourseList courses={filtered} />
      </section>
    </>
  );
}
