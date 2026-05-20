import {Grid, Card, CardMedia, CardActions, CardContent, Typography, Button} from '@mui/material'
import { useEffect, useState } from 'react';
const FavList = () => {
    const [favorites, setFavorites] = useState([]);
    useEffect(()=>{
    const savedFavorites = JSON.parse(localStorage.getItem("favoriteMovies"));
    setFavorites(savedFavorites);
 },[] )
 const RemoveHandleClick = (idToremove) =>{
    const savedFavorites = JSON.parse(localStorage.getItem("favoriteMovies"));
    const updatedFavorites = savedFavorites.filter((movie) => movie.id !== idToremove);
    setFavorites(updatedFavorites);
    localStorage.setItem("favoriteMovies", JSON.stringify(updatedFavorites));
 }
    return (
        <div>
            <Grid container spacing={2} className="flex justify-center">
                
            {
            favorites && !!favorites.length && favorites.map((movie)=>{
               return( 
                <div key={movie.id}>
                    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
        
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
        <Button size="small" onClick={()=>{RemoveHandleClick(movie.id)}}>Remove to Fav</Button>
        <Button size="small">Add to watchList</Button>
      </CardActions>
    </Card>
                </div>
               )
            })
        }
        {/* <Pagination count={totalPages} color='primary' page={page} 
        onChange={(event,value)=>
            {handleChange(value)}}
        /> */}
        </Grid>
        </div>
    );
};

export default FavList;