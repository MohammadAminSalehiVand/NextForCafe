"use client"

import { useState } from "react";
import { ProductUpdateDto } from "./page";
import { useRouter } from "next/navigation";
function EditProduct({product} : {product : ProductUpdateDto}) {
    const router = useRouter();
    const [productName, setproductName] = useState(product?.productName ?? ""); 
    const [price, setprice] = useState(product?.price?.toString() ?? "");
    const [amount, setamount] = useState(product?.productInventory?.toString() ?? "");
    const [offPercent, setoffPercent] = useState(product?.offPricePercent?.toString() ?? "");
    const [description, setdescription] = useState(product?.description ?? "");
    const [updateDescription, setupdatedescription] = useState("");
    const [reloadKey, setreloadkey] = useState(0);


    async function submitHandler(e: React.FormEvent) {
        e.preventDefault();
        const newProduct : ProductUpdateDto = {
            id : product.id,
            description : description,
            offPricePercent : Number(offPercent),
            price : Number(price),
            productInventory : Number(amount),
            productName : productName,
            updateDescription : updateDescription
            
        }
        console.log(newProduct);
        const res = await fetch("http://localhost:5246/api/Product/UpdateProduct",
            {
                method : "PUT",
                headers : {
                    "Content-Type" : "application/json"
                } ,
                body : JSON.stringify(newProduct),
                credentials : "include"
            }
        )
        if(res.ok) {
            try{
                router.back();
            }
            catch{
                router.push("./UserPanel");
            }
        }
        }

    return ( <div className="p-5 border-2 col-span-4 rounded-es-2xl border-indigo-900 shadow-[-10px_10px_35px_rgba(49,44,133,0.40)] transition hover:shadow-[-10px_10px_35px_rgba(49,44,133,0.8)]"  key={reloadKey}>
            <h3 className="bg-orange-700 p-3 rounded-ee-2xl rounded-se-2xl text-lg capitalize">updating product</h3>
            <form onSubmit={submitHandler} className="flex flex-col">
                <input required type="text" onChange={(e) => setproductName(e.target.value)} value={productName}
                className="my-5 border-2 rounded text-lg px-7 py-3 outline-none border-gray-600 shadow-[0_0_20px_rgba(255,255,255,0.2)]" placeholder="Product Name" />
                <div className="flex justify-between">
                    <input required type="number" min={`1000`} onChange={(e) => setprice((e.target.value))} value={price}
                    className="my-5 border-2 rounded text-sm w-1/4 px-7 py-3 outline-none border-gray-600 shadow-[0_0_20px_rgba(255,255,255,0.2)]" placeholder="Price" />
                    <input required type="number" min={`0`} onChange={(e) => setamount(e.target.value)} value={amount}
                    className="my-5 border-2 rounded text-sm w-1/4 px-7 py-3 outline-none border-gray-600 shadow-[0_0_20px_rgba(255,255,255,0.2)]" placeholder="Amount" />
                    <input required type="number" min={`0`} max={`100`} onChange={(e) => setoffPercent(e.target.value)} value={offPercent}
                    className="my-5 border-2 rounded text-sm w-1/4 px-7 py-3 outline-none border-gray-600 shadow-[0_0_20px_rgba(255,255,255,0.2)]" placeholder="Off Percent" />
                </div>
                <textarea onChange={(e) => setdescription(e.target.value)} placeholder="Description" value={description}
                className="my-5 border-2 resize-none h-52 rounded text-sm px-7 py-3 outline-none border-gray-600 shadow-[0_0_20px_rgba(255,255,255,0.2)]"></textarea>
                <input type="text" maxLength={100} onChange={(e) => setupdatedescription(e.target.value)}
                className="my-5 border-2 rounded text-sm w-fulls px-7 py-3 outline-none border-gray-600 shadow-[0_0_20px_rgba(255,255,255,0.2)]" placeholder="Update Description (Optional)" />
                <div className="flex flex-row justify-between">
                    <input type="button" value="Clear" onClick={() => setreloadkey(prev => prev + 1)} className="self-start bg-orange-700 px-5 py-3 rounded-xl cursor-pointer"/>
                    <input type="submit" value="Update" className="self-start bg-orange-700 px-5 py-3 rounded-xl cursor-pointer" />
                </div>
            </form>   
        </div> );
}

export default EditProduct;