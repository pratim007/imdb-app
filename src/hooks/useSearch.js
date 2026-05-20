import { useEffect, useState } from "react";
import { movieInstance } from "../api/apiAuthentication";

const useSearch = () =>{
    const [result,setResult] = useState([]);
    const [error,setError] = useState('');
    const [isLoading,setLoading] = useState(false);
    const [page,setPage] = useState(1);
    const [totalPages,setTotalpage] = useState(1);
    const [query,setQuery] = useState('');

    const handleChng = (quer) =>{
        //setPage(newpage);
        //console.log(query);
        setQuery(quer);

    }

    const searchMovies = async () => {
        try{ 
            setLoading(true);
            const result = await movieInstance.get(`/search/movie?query=${query}`);
            console.log(result);
            setResult(result.data.results);
            setTotalpage(result.data.total_pages);
        }
        catch(error)
        {
            setError(error);
        }
        finally {
            setLoading(false);
        }
    }; 

    

    useEffect(()=>{
         searchMovies();
     },[query]);

    return{
        result,
        isLoading,
        error,
        page,
        totalPages,
        handleChng
    }
};
export default useSearch;