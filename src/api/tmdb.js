import axios from "axios"

const API_KEY = "YOUR_API_KEY"

const instance = axios.create({
  baseURL: "https://api.themoviedb.org/3"
})

export const requests = {

  trending: `/trending/movie/week?api_key=${API_KEY}`,

  netflixOriginals:
  `/discover/tv?api_key=${API_KEY}&with_networks=213`,

  topRated:
  `/movie/top_rated?api_key=${API_KEY}`,

  actionMovies:
  `/discover/movie?api_key=${API_KEY}&with_genres=28`

}

export default instance