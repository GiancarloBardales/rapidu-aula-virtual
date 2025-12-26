import { listEvaluations } from "../../../lib/courses.js";
import EvaluationsClient from "./ui.jsx";

export const dynamic = "force-dynamic";

export default async function EvaluationsPage(){
  return <EvaluationsClient evals={listEvaluations()} />;
}
