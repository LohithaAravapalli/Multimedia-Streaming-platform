import { useState } from "react"
import ReactPlayer from "react-player"

function Card({movie}){

const [hover,setHover] = useState(false)

return(

<div
onMouseEnter={()=>setHover(true)}
onMouseLeave={()=>setHover(false)}

style={{
position:"relative",
minWidth:"200px",
cursor:"pointer"
}}
>

{/* Movie Poster */}

<img
src={movie.thumbnail}
alt={movie.title}

style={{
width:"200px",
height:"300px",
objectFit:"cover",
borderRadius:"8px"
}}
/>

{/* Hover Preview */}

{hover && (

<div style={{
position:"absolute",
top:0,
left:0,
width:"100%",
height:"100%",
background:"#000",
borderRadius:"8px",
overflow:"hidden"
}}>

<ReactPlayer
url={movie.trailer}
playing
muted
width="100%"
height="65%"
/>

<div style={{padding:"10px",color:"white"}}>

<h4>{movie.title}</h4>

<div style={{display:"flex",gap:"10px"}}>

<button style={{
background:"#e50914",
border:"none",
padding:"5px 10px",
color:"white",
cursor:"pointer"
}}>
▶ Play
</button>

<button style={{
background:"#333",
border:"none",
padding:"5px 10px",
color:"white",
cursor:"pointer"
}}>
ℹ More Info
</button>

</div>

</div>

</div>

)}

</div>

)

}

export default Card