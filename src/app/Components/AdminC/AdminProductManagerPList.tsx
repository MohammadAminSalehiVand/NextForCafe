"use client"

import { useEffect, useState } from "react";
import { ProductDto } from "../AdminPage";
import Link from "next/link";

function AdminProductManagerPList() {
    const [productList,setProductList] = useState<ProductDto[]>([]);
    const [page , setPage] = useState<number>(1);
    const productListRefreshing = async () => {
          const res = await fetch("http://localhost:5246/api/Product/GetAllProduct",
            {
                method : "POST",
                headers: { "Content-Type": "application/json" },
                body : JSON.stringify({page : 1 , pageSize : 10}),
                credentials : "include",
            }
        );
        if(!res.ok) alert("Somthing Went Wrong About Products");
        else{
            let data : ProductDto[] = await res.json();
            data = productList.concat(data);
            setProductList(data);
        }

    };
    useEffect(() =>{
        productListRefreshing();
    }
    ,[]
    );
    return ( 
    <div className="col-span-4 flex flex-col p-5 border-2 rounded-ee-2xl border-indigo-900 
        shadow-[+10px_10px_35px_rgba(49,44,133,0.40)] 
        transition hover:shadow-[+10px_10px_35px_rgba(49,44,133,0.8)] scroll-smooth overflow-y-scroll">
            {productList.map((p) => 
            <div key={p.id} className="flex flex-col my-3 border-b-2 border-amber-700 pb-2">
                <h3 className="text-2xl font-bold">{p.productName}</h3>
                <div className="grid grid-cols-2">
                    <span>Price : {p.price}</span>
                    <span>Inventory : {p.productInventory}</span>
                    <span>OFF : {p.offPricePercent}</span>
                    <Link href={`./UserPanel/Edit?id=${p.id}`} className="bg-orange-600 border-2 border-indigo-900 rounded-xl text-center">Edit</Link>
                </div>
            </div>
            )}
            <button onClick={productListRefreshing}>Load More</button>
    </div> );
}

export default AdminProductManagerPList;