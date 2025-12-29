import { cookies } from "next/headers";
import { notFound, unauthorized } from "next/navigation";
import EditProduct from "./EditProduct";
export interface ProductUpdateDto{
    id : string,
    productName? : string,
    description? : string,
    productInventory? : number,
    price? : number,
    offPricePercent? : number,
    updateDescription? : string,
}

async function Edit({searchParams} : {searchParams : {id : string}}) {
    const {id} = await searchParams;
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;
    if(!token) unauthorized();
    else{
        const res = await fetch("http://localhost:5246/api/Auth/CheckingAuthorization",
            {
                method:"GET",
                headers:{Cookie: `auth_token=${token}`},
                cache:"no-cache"
            }
        )
        if(res.ok)
        {
            const data : number = await res.json();
            if (data != 1 )  unauthorized();
        
        const res3 = await fetch(`http://localhost:5246/api/Product/GetByIdProduct/${id}`);
        if(!res3.ok){
            notFound();
        }
        const data2 : ProductUpdateDto = await res3.json();
        return ( <>
            <EditProduct product={data2}/>
        </>);
        }
    }
}

export default Edit;