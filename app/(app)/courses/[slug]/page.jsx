import { getCourse } from "../../../../lib/courses.js";
import CourseDetailClient from "./CourseDetailClient.jsx";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function CourseDetail({ params }){
  const course = getCourse(params.slug);
  if(!course){
    return (
      <div className="glass card" style={{ borderRadius:18 }}>
        <div className="h2">Curso no encontrado</div>
        <p className="small" style={{ marginTop: 6 }}>Revisa <span className="kbd">data/courses.json</span>.</p>
        <hr className="hr" />
        <Link className="chip" href="/courses">Volver</Link>
      </div>
    );
  }
  return <CourseDetailClient course={course} />;
}
