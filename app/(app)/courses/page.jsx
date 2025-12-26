import { listCourses } from "../../../lib/courses.js";
import CoursesClient from "./ui.jsx";

export const dynamic = "force-dynamic";

export default async function CoursesPage(){
  return <CoursesClient courses={listCourses()} />;
}
