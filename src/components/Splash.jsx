import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import logo from "../assets/streamx-logo.png"

function Splash(){

const navigate = useNavigate()

useEffect(()=>{

setTimeout(()=>{
navigate("/home")
},3000)

},[])

return(

<div style={{
height:"100vh",
background:"black",
display:"flex",
justifyContent:"center",
alignItems:"center"
}}>

<img
src={logo}
alt="StreamX"
style={{
width:"250px",
animation:"zoom 3s ease"
}}
/>

</div>

)

}

export default Splash