import React from "react";
import { ProductDto } from "../Context/AppContext";
import Link from "next/link";

export interface LIProductChildren{
    children:React.ReactNode;
    Product:ProductDto;
}

function ProductBox({children , Product}:LIProductChildren) {
    return ( 
    <div className="flex flex-col justify-between p-3 bg-green-900 rounded-2xl">
        <h3 className="text-3xl font-bold uppercase">{Product.productName}</h3>
        <p className="capitalize tracking-wider my-4 text-gray-400 font-bold text-sm">{Product.description}</p>
        <div className="flex justify-between">
            <span>Remaining : {Product.productInventory}</span>
            <span className="flex flex-col justify-center">
                {Product.offPricePercent != 0 ?(
                    <>
                    
                        <span className="line-through">
                            Price : {Product.price} R    
                        </span>
                        <span>
                            Price : {Product.price - (Product.price * (1 / Product.offPricePercent))}
                        </span>
                    </>):(
                 <span>
                        Price : {Product.price} R
                    </span>)
                }
            </span>
        </div>
        <span><Link href={`./${Product.id}`}>To Page</Link></span>
    </div> );
}

export default ProductBox;