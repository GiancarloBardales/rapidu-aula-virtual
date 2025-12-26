"use client";
const KEY = "rapidu_profile_v2";

export function defaultProfile(){
  return {
    name: "Armando Paredes",
    email: "armando.paredes@rapidu.com",
    role: "Estudiante",
    bio: "Aprendiendo ofimática con contenido propio en Rapidu."
  };
}

export function loadProfile(){
  if(typeof window==="undefined") return defaultProfile();
  try{
    const raw = window.localStorage.getItem(KEY);
    if(!raw) return defaultProfile();
    return { ...defaultProfile(), ...JSON.parse(raw) };
  }catch{
    return defaultProfile();
  }
}

export function saveProfile(p){
  if(typeof window==="undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(p));
}
