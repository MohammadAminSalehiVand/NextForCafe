"use client"

import React, { useState } from "react"
import { ProductDto } from "../AdminPage";
import { useRouter } from "next/navigation";


function AdminProductManagerAdd() {
    const router = useRouter();
    const [ productName,setproductName ] = useState("");
    const [ price,setprice ] = useState("");
    const [ amount,setamount ] = useState("");
    const [ offPercent,setoffPercent ] = useState("");
    const [ description,setdescription ] = useState("");
    const [ reloadKey,setreloadkey ] = useState(0);
    const submitHandler = async ( e : React.FormEvent) =>{
        e.preventDefault();
        let product : ProductDto;
        product = {
            id : "00000000-0000-0000-0000-000000000000",
            description : description,
            productName : productName,
            price : Number(price),
            productInventory : Number(amount) ,
            offPricePercent : Number(offPercent)

        }
        const res2 = await fetch("http://localhost:5246/api/Product/CreateProduct",
            {
                method : "POST",
                body : JSON.stringify(product),
                headers: { "Content-Type": "application/json" },
                credentials : "include"
            }
        )
        if(res2.ok){
            setreloadkey(prev => prev +1);
        }
        else{
            alert(`Error ${res2.status} `);
            if(res2.status == 401) router.push("/UserPanel");
        }
    };
    
    return ( 
        <div className="p-5 border-2 col-span-4 rounded-es-2xl border-indigo-900 shadow-[-10px_10px_35px_rgba(49,44,133,0.40)] transition hover:shadow-[-10px_10px_35px_rgba(49,44,133,0.8)]"  key={reloadKey}>
            <h3 className="bg-orange-700 p-3 rounded-ee-2xl rounded-se-2xl text-lg capitalize">adding new product</h3>
            <form onSubmit={submitHandler} className="flex flex-col">
                <input required type="text" onChange={(e) => setproductName(e.target.value)}
                className="my-5 border-2 rounded text-lg px-7 py-3 outline-none border-gray-600 shadow-[0_0_20px_rgba(255,255,255,0.2)]" placeholder="Product Name" />
                <div className="flex justify-between">
                    <input required type="number" min={`1000`} onChange={(e) => setprice((e.target.value))}
                    className="my-5 border-2 rounded text-sm w-1/4 px-7 py-3 outline-none border-gray-600 shadow-[0_0_20px_rgba(255,255,255,0.2)]" placeholder="Price" />
                    <input required type="number" min={`0`} onChange={(e) => setamount(e.target.value)}
                    className="my-5 border-2 rounded text-sm w-1/4 px-7 py-3 outline-none border-gray-600 shadow-[0_0_20px_rgba(255,255,255,0.2)]" placeholder="Amount" />
                    <input required type="number" min={`0`} max={`100`} onChange={(e) => setoffPercent(e.target.value)} value={"0"}
                    className="my-5 border-2 rounded text-sm w-1/4 px-7 py-3 outline-none border-gray-600 shadow-[0_0_20px_rgba(255,255,255,0.2)]" placeholder="Off Percent" />
                </div>
                <textarea onChange={(e) => setdescription(e.target.value)} placeholder="Description"
                className="my-5 border-2 resize-none h-52 rounded text-sm px-7 py-3 outline-none border-gray-600 shadow-[0_0_20px_rgba(255,255,255,0.2)]"></textarea>
                <div className="flex flex-row justify-between">
                    <input type="submit" value="Create" className="self-start bg-orange-700 px-5 py-3 rounded-xl cursor-pointer" />
                    <input type="button" value="Clear" onClick={() => setreloadkey(prev => prev + 1)} className="self-start bg-orange-700 px-5 py-3 rounded-xl cursor-pointer"/>
                </div>
            </form>   
        </div>
    );
}

export default AdminProductManagerAdd;