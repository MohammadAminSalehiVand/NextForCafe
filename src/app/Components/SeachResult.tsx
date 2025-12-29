"use client"
import { useAppContext } from "../Context/AppContext";
import ProductBox from "./ProductBox";

function SeachResultHome() {
    const context = useAppContext();
    const {productList} = context;
    return ( 
        <div>
            <div className="flex flex-row justify-evenly mt-5">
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