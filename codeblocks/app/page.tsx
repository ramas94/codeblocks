import { prisma } from "@/database";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Link from "next/link";
import { logout } from "./api";




export default async function Home() {

  const cookieStore = await cookies();
  const userId = cookieStore.get("user_id")?.value;
  if(!userId){
    redirect("/login");
  }


   const blocks = await prisma.block.findMany({
    where: { userId: Number(userId) }
  });

  return (
  
    <main className="PageBackground">
    <form action={logout} id="logout">
    <button type="submit" className="AppButton">
    Logout
    </button>
    </form>
      <div className="max-w-2xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-semibold text-gray-800">Code Blocks</h1>
          <Link
            href="/blocks/create"
            className="AppButton"
          >
            + Create Block
          </Link>
        </header>

        {blocks.length === 0 ? (
          <p className="text-gray-500 italic text-center">
            No blocks yet. Create one to get started!
          </p>
        ) : (
          <ul className="space-y-3">
            {blocks.map((block) => (
              
              <li
                key={block.id}
                className="p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition"
              >
                <Link key={block.id} href={`/blocks/${block.id}`} className="block" ><span className="text-gray-800 font-medium">{block.title}</span></Link>
                
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}


