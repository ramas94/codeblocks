import { prisma } from "@/database";
import { redirect } from "next/dist/server/api-utils";
import { cookies } from "next/headers";
import Link from "next/link";
import { handleLogin } from "../api";

export default function LoginPage(){


    return (
        <main className="PageBackground">  
        <Link href={"/"}><button className="AppButton" id="NavHomeButton">Go Back Home</button></Link>     
         <div className="AppBody">
            <h1 className="Title">User Login</h1>
            <form action={handleLogin}>
                <div className="AppForm">
                <label>Username</label>
                <input type="text" name="username" className="FormField" placeholder="enter your username" />
                <label>Password</label>
                <input type="password" name="password" className="FormField" placeholder="enter your password" required />
                <button className="AppButton" type="submit">Login</button>
                </div>
            </form>

        </div>
        </main>




    )
   


}