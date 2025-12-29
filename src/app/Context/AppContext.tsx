"use client"
import { useRouter } from "next/navigation";
import { createContext, useState, useContext, ReactNode } from "react";

export interface ProductDto {
    id : string,
    productName : string,
    description? : string,
    productInventory : number,
    price : number,
    offPricePercent : number
}
interface AppContextType {
  text: string;
  setText: React.Dispatch<React.SetStateAction<string>>;
  searchText: string;
  setSearchText: React.Dispatch<React.SetStateAction<string>>;
  doingSearchFromNav:() => Promise<void>;
  addingToCart : (id :string) => void;
  removingFromCart : (id :string) => void;
  productList: ProductDto[];
  setProductList :React.Dispatch<React.SetStateAction<ProductDto[]>>;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [text, setText] = useState<string>(" ");
  const [searchText, setSearchText] = useState<string>(" ");
  const [productList,setProductList] = useState<ProductDto[]>([]);
  const addingToCart = async (id : string) => {
    await fetch(`http://localhost:5246/api/Product/AddingToCart/${id}`);
  }
  const removingFromCart = async (id : string) =>{
    await fetch(`http://localhost:5246/api/Product/RemovingFromCart/${id}`);
  }
  const doingSearchFromNav = async () =>{
      router.push(`./Search?search=${searchText}`);
  }
  
  return (
    <AppContext.Provider value={{ text, setText 
    , searchText, setSearchText
    , doingSearchFromNav
    , productList , setProductList, addingToCart , removingFromCart}}>
      {children}
    </AppContext.Provider>
  );
}
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext باید داخل AppProvider استفاده شود");
  }
  return context;
}