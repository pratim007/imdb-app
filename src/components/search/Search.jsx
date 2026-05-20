import { Box, Button, TextField } from "@mui/material"
import { useState } from "react";
import useSearch from "../../hooks/useSearch";

const Search = () => {
    const [query, setQuery] = useState("");
    const { result, page, totalPages, handleChng} = useSearch();
    
    const handleSearch = (event) =>{
        event.preventDefault();
       //console.log(query);
        handleChng(query);
        console.log(result);
    }
  return (
    <>
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
    <TextField id="standard-basic" label="Standard" variant="standard" 
    value={query} onChange={(event)=> setQuery(event.target.value)}/>
    <Button type="submit" onClick={handleSearch}>SEARCH</Button>
    </Box>
    
    </>
  )
}

export default Search
