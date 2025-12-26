import { getCourse } from "../../../../lib/courses.js";
import CertificateClient from "./ui.jsx";

export const dynamic = "force-dynamic";

export default async function CertificatePage({ params }){
  const course = getCourse(params.slug);
  return <CertificateClient course={course} />;
}
