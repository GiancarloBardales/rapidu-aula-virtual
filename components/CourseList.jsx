"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { loadCourseProgress, computeProgressPercent } from "./progressStore.js";

export default function CourseList({ courses }){
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const onFocus = () => setTick(t => t + 1);
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);

  const enriched = useMemo(() => {
    return (courses || []).map(c => {
      const p = loadCourseProgress(c.slug);
      const { percent } = computeProgressPercent(c, p);
      return { c, percent };
    });
  }, [courses, tick]);

  return (
    <div className="list">
      {enriched.map(({ c, percent }) => (
        <article key={c.slug} className="course">
          <div className="courseTop">
            <h3 className="courseTitle">{c.title}</h3>
            <span className={"chip " + (percent === 100 ? "badgeGood" : "")}>
              {percent === 100 ? "Completado" : `${percent}%`}
            </span>
          </div>

          <div className="courseMeta">
            <span>{c.duration}</span>
            <span>Profesor: {c.instructor}</span>
            <span>Exámenes: {(c.evaluations || []).length}</span>
          </div>

          <p className="courseDesc">{c.description}</p>

          <div style={{ display:"flex", gap:10, alignItems:"center", flexWrap:"wrap" }}>
            <Link className="chip" href={`/courses/${c.slug}`}>Abrir curso</Link>
            <span className="chip">{c.category} • {c.level}</span>
          </div>
        </article>
      ))}
    </div>
  );
}
