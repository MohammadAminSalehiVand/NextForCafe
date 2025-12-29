"use client"
import profileImage from "../favicon.ico";
import {  useAppContext } from "../Context/AppContext";
import Link from "next/link";
const NavbarHome = () =>
{
    const context = useAppContext();
    const {setSearchText,doingSearchFromNav} = context;
    return(
        <nav className="flex justify-between bg-blue-800 w-full h-16 mb-10">
            <ul className="font-bold flex justify-evenly w-1/2 
            capitalize self-center text-xl tracking-wider">
                <Link href="./" className="w-1/7 text-center rounded-xl py-2.5 
                transition duration-500 
                shadow-[0px_10px_20px_rgba(0,0,0,0.6)] 
                bg-[rgba(0,0,0,0.1)] 
                hover:bg-[rgba(0,0,0,0.5)] hover:shadow-[0_5px_25px_rgba(0,0,0,0.4)]">
                    <li className="transition w-full hover:scale-110">Home</li></Link>

                <Link href="./" className="w-1/7 text-center rounded-xl py-2.5 
                transition duration-500 
                shadow-[0px_10px_20px_rgba(0,0,0,0.6)] 
                bg-[rgba(0,0,0,0.1)] 
                hover:bg-[rgba(0,0,0,0.5)] hover:shadow-[0_5px_25px_rgba(0,0,0,0.4)]">
                    <li className="transition w-full hover:scale-110">Explore</li></Link>

                <Link href="./" className="w-1/7 text-center rounded-xl py-2.5 
                transition duration-500 
                shadow-[0px_10px_20px_rgba(0,0,0,0.6)] 
                bg-[rgba(0,0,0,0.1)] 
                hover:bg-[rgba(0,0,0,0.5)] hover:shadow-[0_5px_25px_rgba(0,0,0,0.4)]">
                    <li className="transition w-full hover:scale-110">Blog</li></Link>

                <Link href="./" className="w-1/7 text-center rounded-xl py-2.5 
                transition duration-500 
                shadow-[0px_10px_20px_rgba(0,0,0,0.6)] 
                bg-[rgba(0,0,0,0.1)] 
                hover:bg-[rgba(0,0,0,0.5)] hover:shadow-[0_5px_25px_rgba(0,0,0,0.4)]">
                    <li className="transition w-full hover:scale-110">About</li></Link>
                    
            </ul>
            <div className="flex justify-between w-2/9 rounded-xl h-7/10 self-center bg-[rgba(0,0,0,0.3)]">
                <span className="cursor-pointer w-1/4 flex justify-around self-center h-full text-center px-4
                 rounded border-e-2 border-blue-800 select-none">
                    <button className="cursor-pointer self-center text-3xl" 
                    onClick={doingSearchFromNav}>🔍</button>
                </span>
                <input className="outline-none hover:outline-none focus:outline-none w-full px-2" type="text" 
                onChange={(e) => setSearchText(e.target.value)}/>
            </div>
            <div className=" self-center flex flex-row justify-evenly py-3 h-full">
                <Link href="../Cart" className="self-center text-2xl h-fit mx-2">🛒</Link>
                <Link href="/UserPanel"><img className="select-none p-1.5 me-5 cursor-pointer h-full" src={profileImage.src} alt="Profile"/></Link>
            </div>
        </nav>);
}
export default NavbarHome;