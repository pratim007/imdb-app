import axios from "axios";

const MOVIES_API_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMTBlZTYxYjUxMzhhZDU2NDIwY2E0NDhjMGRjNDZhYyIsIm5iZiI6MTc3NjA4NjYwNS44ODIsInN1YiI6IjY5ZGNlZTRkMWY4ZmQ3YTc3MWQ5MzgzNyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Zx6vOqp6MNupndtW8FbbmV6cq5y7FuikWPfeFhmqhII';

export const movieInstance = axios.create({
    baseURL: "https://api.themoviedb.org/3",
    headers:{
        Authorization: `Bearer ${MOVIES_API_TOKEN}`
    },
    responseType:"json",
})