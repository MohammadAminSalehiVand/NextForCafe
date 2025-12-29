"use client"
import { useAppContext } from "@/app/Context/AppContext";
import ProductBox from "@/app/Components/ProductBox";
import { ProductDto } from "../Components/AdminPage";

function SeachResultHome({products} : {products : ProductDto[]}) {
    const productList = products;
    return ( 
        <div className="px-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 mt-5">
            {productList.map((e) => 
                <ProductBox key={e.id} Product={e}>
                    <span >{e.productName}</span>
                </ProductBox>
            )}
            </div>
        </div>
    );
}

export default SeachResultHome;