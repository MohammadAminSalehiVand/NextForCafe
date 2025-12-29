import { UserResponse } from "../UserPanel/page";
import AdminInfoPage from "./AdminC/AdminInfoPage";
import AdminProductManager from "./AdminC/AdminProductManager";


export interface ProductDto{
    id : string,
    productName : string,
    description? : string,
    productInventory: number,
    price : number,
    offPricePercent : number,
}
function AdminPage({user } : {user : UserResponse }) {


    return ( <section className="w-3/4 mx-auto">
        <AdminInfoPage user={user}/>
        <AdminProductManager/>
    </section> );
}

export default AdminPage;