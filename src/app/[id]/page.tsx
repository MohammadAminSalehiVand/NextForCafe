import ProductBoxPage from "./ProductPageC/ProductBoxPage";
import {ProductDto} from "../Context/AppContext";
async function ProductPage({params} : {params : Promise<{id:string}>}) {
    const {id} = await params;
    console.log(`https://localhost:7235/api/Product/GetByIdProduct/${id}`);
    const res = await fetch(`http://localhost:5246/api/Product/GetByIdProduct/${id}`
    );
    let data : ProductDto;
    if (res.ok){
        data = await res.json();
    }
    else{
        data = {
            id : "Not Found",
            price : 0,
            description : "Not Found",
            productName : "Not Found",
            offPricePercent : 0,
            productInventory : 0
        }
    }
    return ( 
        <section>
            <ProductBoxPage Product={data}/>
        </section> );
}

export default ProductPage;