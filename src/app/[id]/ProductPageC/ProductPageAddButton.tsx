"use client"

import { useAppContext } from "@/app/Context/AppContext";

function ProductPageAddButton({id} : {id : string}) {
    const context = useAppContext();
    return ( <button onClick={() => context.addingToCart(id)} >Add to Cart</button> );
}

export default ProductPageAddButton;