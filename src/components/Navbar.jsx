import { Link } from "react-router-dom";

function Navbar(){

return(

<div style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
padding:"15px 40px",
background:"#111"
}}>

<h2 style={{color:"#e50914"}}>StreamX</h2>

<div style={{display:"flex",gap:"25px"}}>

<Link to="/" style={{color:"white"}}>Home</Link>
<Link to="/movies" style={{color:"white"}}>Movies</Link>
<Link to="/music" style={{color:"white"}}>Music</Link>
<Link to="/podcasts" style={{color:"white"}}>Podcasts</Link>
<Link to="/favorites" style={{color:"white"}}>My List</Link>
<Link to="/login" style={{color:"white"}}>Login</Link>

</div>

</div>

)

}

export default Navbar;