import { cookies } from "next/headers";
import LoginPage from "../Components/LoginPage";
import AdminPage from "../Components/AdminPage";
import WritterPage from "../Components/WritterPage";
import ReaderPage from "../Components/ReaderPage";
import { unauthorized } from "next/navigation";

interface Bill{
    id: string ,
    date : string ,
    totalPrice : number ,
    totalAmount : number ,
    productId : string ,
}

export interface UserResponse{
    fullName : string ,
    email : string,
    phoneNumber : string,
    entityRole : string,
    birthDate : string | undefined,
    isMarried : boolean | undefined,
    bills : Bill | undefined[] | undefined,
}
async function Login() {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;
    if(!token){
        return <LoginPage/>;
    }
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
            const res2 = await fetch("http://localhost:5246/api/User/GettingUserActiveInfo",
            {
                method:"GET",
                headers:{Cookie: `auth_token=${token}`},
                cache:"no-cache"
            });
            if (!res2.ok) return unauthorized();
            const user : UserResponse = await res2.json();
            if(data == 1) return <AdminPage user={user}/>
            else if(data == 2) return <WritterPage user={user}/>
            else if(data == 3) return <ReaderPage user={user}/>
            else return unauthorized();
        }
        else{
            return unauthorized();
        } 
            
    }
}

export default Login;