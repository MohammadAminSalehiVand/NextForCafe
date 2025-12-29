"use client"
import profilePic from "@/app/.Photos/profile-default-svgrepo-com.svg"
import { UserResponse } from "../../UserPanel/page";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
function AdminInfoPage({user} : {user : UserResponse}) {
    const router = useRouter();
    const [logoutSure , setLogoutSure] = useState("hidden");

    useEffect(() => {
  const handleScroll = () => {
    const element = document.getElementById("UserPortabl");
    if (element) {
      if (window.scrollY > 200 && window.scrollY <= 950) {
        element.style.opacity = `${1 - (window.scrollY - 200) / 750}`;
        element.style.scale = `${0.5 + ( 0.5 - (window.scrollY -200 ) / 2000)}`;
        element.style.marginTop = `${window.scrollY - 200}px`;
    } else if (window.scrollY > 950) {
        element.style.marginTop = `750px`;
        element.style.scale = `0`;
        element.style.opacity = "0";
        setLogoutSure("hidden");
    } else {
        element.style.marginTop = `0px`;
        element.style.scale = `1`;
        element.style.opacity = "1";
      }
    }
  };

  window.addEventListener("scroll", handleScroll);
  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);
    const logoutHandle = async () =>{
        const res = await fetch("http://localhost:5246/api/Auth/Logout",
            {
                method:"POST",
                credentials : "include"
            }
        )
        if(res.ok) router.push("./")
    }
    return ( 
    <div id="UserPortabl" className={`flex flex-col items-center w-full flex-wrap bg-indigo-900 rounded-2xl`}>
        <div  className={`grid md:grid-cols-3 grid-cols-1 bg-indigo-900 p-5 rounded-2xl text-lg md:text-xl font-bold tracking-wide`}>
            <div className="col-span-1 md:col-span-2 self-center flex flex-col md:h-4/6 justify-evenly items-end">
                <h3 className="w-11/12 flex justify-between flex-col md:flex-row"><span className="self-start pl-1.5 md:self-center w-fit text-nowrap">
                    Name : </span><span className="bg-indigo-950 md:max-w-3/4 w-full rounded  p-2 block">{user.fullName}</span>
                </h3>
                <p className="w-11/12 flex flex-col md:flex-row justify-between"><span className="self-start pl-1.5 md:self-center w-fit text-nowrap">
                    Phone : </span><span className="bg-indigo-950 md:max-w-3/4 w-full rounded  p-2 block">{user.phoneNumber}</span>
                </p>
                <p className="w-11/12 flex justify-between flex-col md:flex-row"><span className="self-start pl-1.5 md:self-center w-fit text-nowrap">
                    Role : </span><span className="bg-indigo-950 md:max-w-3/4 w-full rounded  p-2 block">{user.entityRole}</span>
                </p>
            </div>
            <div className="bg-indigo-900 col-span-2 sm:col-span-1">
                <img src={profilePic.src} className="bg-indigo-900 xl:w-fit lg:w-70 md:w-50" alt="Cafe cafe" />
            </div>
        </div>
        <button onClick={() => logoutSure == "" ? setLogoutSure("hidden") : setLogoutSure("")} className="bg-red-600 mb-5 font-extrabold uppercase px-5 py-2 rounded cursor-pointer">Logout</button>
        <div className={`shadow-[0px_0px_35px_rgba(29,24,53,0.40)] grid grid-cols-2 px-10 py-4 bg-indigo-700 ${logoutSure} mb-5`}>
            <p className="text-center font-bold text-2xl rounded-2xl capitalize col-span-2">are you sure you want to log out?</p>
            <button onClick={logoutHandle} className="bg-red-600 font-extrabold uppercase px-5 py-2 rounded cursor-pointer">Im Sure</button>
            <button onClick={() => setLogoutSure("hidden")} className="bg-green-600 font-extrabold uppercase px-5 py-2 rounded cursor-pointer">I Don't Want</button>
        </div>
    </div> );
}

export default AdminInfoPage;