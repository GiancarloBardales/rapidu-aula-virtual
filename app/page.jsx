import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default function Page(){
  const session = cookies().get("rapidu_session")?.value;
  if(session === "1") redirect("/dashboard");
  redirect("/login");
}
