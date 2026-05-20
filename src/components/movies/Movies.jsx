import React, { useEffect, useState } from 'react'
import useMovies from '../../hooks/useMovies'
import {Grid, Card, CardMedia, CardActions, CardContent, Typography, Button, Pagination} from '@mui/material'
const Movies = () => {
    const { result, page, totalPages, handleChange} = useMovies();
    console.log(result);
    const [favourites, setFavourites] = useState([]);
    useEffect(()=>{
        const savedFavorites = JSON.parse(localStorage.getItem("favoriteMovies"));
        setFavourites(savedFavorites);
    }, [])
    const addHandleClick = (movie)=>{
        console.log(movie);
        const updateMovie = [...favourites, movie];
        setFavourites(updateMovie);
        
        localStorage.setItem("favoriteMovies", JSON.stringify(updateMovie));
    }
  return (
    <div>
        <Grid container spacing={2} className="flex justify-center">
            {
            result && !!result.length && result.map((movie)=>{
               return( 
                <div key={movie.id}>
                    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {movie.title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {movie.overview}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={()=>{addHandleClick(movie)}}>Add to favList</Button>
        <Button size="small">Add to watchList</Button>
      </CardActions>
    </Card>
                </div>
               )
            })
        }
        <Pagination count={totalPages} color='primary' page={page} 
        onChange={(event,value)=>
            {handleChange(value)}}
        />
        </Grid>
        
    </div>
  );
};

export default Movies
