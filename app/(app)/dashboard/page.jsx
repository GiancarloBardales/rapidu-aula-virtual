import { listCourses, listEvaluations, listResources } from "../../../lib/courses.js";
import DashboardClient from "./ui.jsx";

export const dynamic = "force-dynamic";

export default async function DashboardPage(){
  return (
    <DashboardClient
      courses={listCourses()}
      evals={listEvaluations()}
      resources={listResources()}
    />
  );
}
