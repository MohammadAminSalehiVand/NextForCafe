"use client"
import { ProductDto } from "@/app/Context/AppContext";
function ProductBoxCart({Product}: {Product : ProductDto}) {
    return ( 
    <span className="flex flex-col justify-between p-3 bg-green-900 rounded-2xl">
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
        <div>

        </div>
    </span> );
}

export default ProductBoxCart;