import { listResources } from "../../../lib/courses.js";
import ResourcesClient from "./ui.jsx";

export const dynamic = "force-dynamic";

export default async function ResourcesPage(){
  return <ResourcesClient resources={listResources()} />;
}
