"use client"

import AdminProductManagerAdd from "./AdminProductManagerAdd";
import AdminProductManagerPList from "./AdminProductManagerPList";


function AdminProductManager() {
    
    return ( 
    <div className="grid md:grid-cols-10 sm:grid-cols-2 mt-40 ">
        <AdminProductManagerAdd/>
        <div className="col-span-2"></div>
        <AdminProductManagerPList/>
    </div> 
    );
}

export default AdminProductManager;