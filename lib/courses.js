import courses from "../data/courses.json" assert { type: "json" };

export function listCourses(){ return courses; }

export function getCourse(slug){ return courses.find(c => c.slug === slug) || null; }

export function listEvaluations(){
  return courses.flatMap(c => (c.evaluations || []).map(ev => ({ ...ev, courseSlug: c.slug, courseTitle: c.title })));
}

export function listResources(){
  return courses.flatMap(c => (c.resources || []).map(r => ({ ...r, courseSlug: c.slug, courseTitle: c.title })));
}
