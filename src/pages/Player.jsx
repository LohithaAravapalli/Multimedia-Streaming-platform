import { useParams } from "react-router-dom"
import movies from "../data/movies"

function Player(){

const {id}=useParams()

const movie = movies.find(m => m.id === parseInt(id))

return(

<div className="container">

<h2>{movie.title}</h2>

<video width="800" controls>

<source src={movie.video} type="video/mp4"/>

</video>

</div>

)

}

export default Player