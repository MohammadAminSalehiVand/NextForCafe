"use client"

import { useRouter } from "next/navigation";
import { useState } from "react";

function LoginPage() {
    const [name, setName] = useState<string>("");
    const [pass, setPass] = useState<string>("");
    const router = useRouter();
    const loginSubmit = async (e : React.FormEvent) => {
        e.preventDefault();
        const res = await fetch("http://localhost:5246/api/Auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ Email: name, Password: pass }),
            credentials: "include" 
        });
        
        if (!res.ok) {
            console.error("Login failed:", res.status);
            return;
        }

        // console.log(data.token);
        try{

            router.back();
        }
        catch{
            router.push("/");
        }
        };
    return (
        <div >
        <form className="grid grid-cols-1 gap-2.5 p-5 w-full bg-blue-900 rounded" onSubmit={loginSubmit}>
            <input type="text" required id="UserNameInputLogin" onChange={(e) => setName(e.target.value)}
            className="bg-gray-300 rounded p-1 placeholder:text-gray-600 outline-none text-black" placeholder="Email"/>
            <input type="password" required id="UserPasswordLogin" onChange={(e) => setPass(e.target.value)}
            className="bg-gray-300 rounded p-1 placeholder:text-gray-600 outline-none text-black" placeholder="Password"/>
            <input type="submit" value={"Login"} className="bg-white text-black font-bold uppercase w-1/2 rounded-xl cursor-pointer"/>
        </form>
        
        </div>
     );
}

export default LoginPage;