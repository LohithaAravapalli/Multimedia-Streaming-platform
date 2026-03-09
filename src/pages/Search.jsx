import React, { useState } from "react";

function Search({ data, setMedia }) {

  const [query,setQuery] = useState("");

  const results = data.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{padding:"20px",color:"white"}}>

      <input
        placeholder="Search movies, music, podcasts..."
        value={query}
        onChange={(e)=>setQuery(e.target.value)}
      />

      <div className="search-grid">

        {results.map((item,i)=>(
          <div key={i} onClick={()=>setMedia(item)}>

            <img src={item.image} width="150"/>
            <p>{item.title}</p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Search;