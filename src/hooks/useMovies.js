import { useEffect, useState } from "react";
import { movieInstance } from "../api/apiAuthentication";

const useMovies = () =>{
    const [result,setResult] = useState([]);
    const [error,setError] = useState('');
    const [isLoading,setLoading] = useState(false);
    const [page,setPage] = useState(1);
    const [totalPages,setTotalpage] = useState(1);

    const handleChange = (newpage) =>{
        setPage(newpage);
        console.log(page);

    }

    const getMovies = async () => {
        try{ 
            setLoading(true);
            const result = await movieInstance.get(`/discover/movie?page=${page}`);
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
        getMovies();
    },[page]);

    return{
        result,
        isLoading,
        error,
        page,
        totalPages,
        handleChange
    }
};
export default useMovies;