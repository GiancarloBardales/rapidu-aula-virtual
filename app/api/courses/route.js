import { listCourses } from "../../../lib/courses.js";
export async function GET(){
  return Response.json({ ok: true, total: listCourses().length, courses: listCourses() }, { headers:{ "Cache-Control":"no-store" } });
}
