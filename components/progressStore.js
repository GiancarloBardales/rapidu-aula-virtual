"use client";

const KEY = "rapidu_progress_v1";

function safeParse(raw){
  try { return JSON.parse(raw || "{}"); } catch { return {}; }
}

export function loadAllProgress(){
  if(typeof window==="undefined") return {};
  return safeParse(window.localStorage.getItem(KEY));
}

export function loadCourseProgress(slug){
  const all = loadAllProgress();
  return all[slug] || { completedLessonIds: [], completedAt: null };
}

export function saveCourseProgress(slug, progress){
  if(typeof window==="undefined") return;
  const all = loadAllProgress();
  all[slug] = progress;
  window.localStorage.setItem(KEY, JSON.stringify(all));
}

export function toggleLesson(slug, lessonId){
  const p = loadCourseProgress(slug);
  const set = new Set(p.completedLessonIds || []);
  if(set.has(lessonId)) set.delete(lessonId); else set.add(lessonId);
  const next = { ...p, completedLessonIds: Array.from(set) };
  saveCourseProgress(slug, next);
  return next;
}

export function computeProgressPercent(course, progress){
  const allLessons = (course?.modules || []).flatMap(m => m.lessons || []);
  const total = allLessons.length || 0;
  const done = (progress?.completedLessonIds || []).length;
  const percent = total == 0 ? 0 : Math.round((done / total) * 100);
  return { total, done, percent };
}
