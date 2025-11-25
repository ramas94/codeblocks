"use server";
import { prisma } from "@/database";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

 export async function handleLogin(formData: FormData) {
                "use server";

                const username = formData.get("username") as string;
                const password = formData.get("password") as string;
                const foundUser = await prisma.user.findUnique({
                    where:{username, password},
                });

                if (!foundUser) {
                    redirect("/login");
                } else{
                    (await cookies()).set("user_id", String(foundUser.id));
                    redirect("/");
                }
                
            }


export async function logout() {
  const cookieStore = await cookies();

  cookieStore.delete("user_id");
  redirect("/login");
}
