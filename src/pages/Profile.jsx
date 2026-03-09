import React from "react";

function Profile(){

  const history = JSON.parse(localStorage.getItem("history")) || [];

  return (

    <div style={{padding:"20px",color:"white"}}>

      <h1>User Profile</h1>

      <h2>Watch History</h2>

      {history.map((item,i)=>(
        <div key={i}>

          <img src={item.image} width="120"/>
          <p>{item.title}</p>

        </div>
      ))}

    </div>
  )
}

export default Profile;