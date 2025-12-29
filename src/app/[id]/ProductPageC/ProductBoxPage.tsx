import {ProductDto, useAppContext} from "../../Context/AppContext";
import ProductPageAddButton from "./ProductPageAddButton";
function ProductBoxPage({ Product}:{Product : ProductDto}) {
    if(Product.id != "Not Found")
    return ( 
        <section className="flex flex-row justify-between px-7">
            <div className="flex flex-col self-stretch justify-center">
                
            </div>
            <div className="flex flex-col justify-evenly self-stretch ">
                <h2 className="text-4xl font-extrabold tracking-wide capitalize text-start">{Product.productName}</h2>
                <p className="leading-1.5 text-gray-400">{Product.description}</p>
                <div className="flex flex-row justify-between">
                    {Product.offPricePercent != 0 ?(
                    <span className="flex flex-col">
                    
                        <span className="line-through mb-1">
                            Price : {Product.price} R    
                        </span>
                        <span>
                            Price : {Product.price - (Product.price * (1 / Product.offPricePercent))}
                        </span>
                    </span>):(
                    <span>
                        Price : {Product.price} R
                    </span>)
                    }
                    <ProductPageAddButton id={Product.id}/>
                </div>
            </div>

        </section> );
        else{
            return(
                <section className="text-center mt-5 font-extrabold text-4xl">
                    Product Not Found
                </section>
            );
        }
}

export default ProductBoxPage;