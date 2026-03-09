import { useEffect, useState } from "react"

function Favorites(){

const [movies,setMovies] = useState([])

useEffect(()=>{

const saved = JSON.parse(localStorage.getItem("myList")) || []

setMovies(saved)

},[])

const removeMovie = (id)=>{

const updated = movies.filter(movie => movie.id !== id)

setMovies(updated)

localStorage.setItem("myList", JSON.stringify(updated))

}

return(

<div style={{
background:"black",
color:"white",
minHeight:"100vh",
padding:"20px"
}}>

<h1>⭐ My List</h1>

<div style={{
display:"flex",
gap:"20px",
flexWrap:"wrap"
}}>

{movies.map(movie => (

<div key={movie.id} style={{width:"200px"}}>

<img
src={movie.thumbnail}
alt=""
style={{
width:"200px",
height:"300px",
borderRadius:"8px"
}}
/>

<p>{movie.title}</p>

<button
onClick={()=>removeMovie(movie.id)}
style={{
background:"#e50914",
border:"none",
padding:"5px 10px",
color:"white",
cursor:"pointer"
}}
>
Remove
</button>

</div>

))}

</div>

</div>

)

}

export default Favorites