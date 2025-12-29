import { notFound } from "next/navigation";
import { ProductDto } from "../Context/AppContext";
import SearchResult from "./SearchResult";

async function Search({
  searchParams,
}: {
  searchParams: { search: string };
}) {
    if (searchParams == null) notFound();
  const {search} = await searchParams;

    const res = await fetch(`http://localhost:5246/api/Product/SearchingInProducts/${search == "" ? " " : search}`,);
    console.log(res);
    if(!res.ok) notFound();
    else{
        try{
            const data : ProductDto[] = await res.json();
            console.log(data);
            return (<>
                <SearchResult products={data}/>
            </>);
        }
        catch{
            const data : ProductDto = await res.json();
            console.log(data);
            if(data.description == "Not Found") notFound();
        }

    }
}

export default Search;