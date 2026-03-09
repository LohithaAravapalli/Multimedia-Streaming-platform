import React, { useState } from "react";
import ReactPlayer from "react-player";
import pushpa from "../assets/pushpa.jpg";
import salaar from "../assets/salaar.jpg";
import pathaan from "../assets/pathaan.jpg";
import eega from "../assets/eega.jpg";
import ala from "../assets/ala.jpg";
import bahubali2 from "../assets/bahubali2.jpg";
import war from "../assets/war.jpg";
import kgf from "../assets/kgf.jpg";
const categories = {
  "Recently Added": [
   { 
  title: "RRR",
  image: "https://upload.wikimedia.org/wikipedia/en/d/d7/RRR_Poster.jpg",
  url: "https://www.youtube.com/watch?v=NgBoMJy386M"
},
    {
      title: "Jawan",
      image: "https://image.tmdb.org/t/p/w500/jFt1gS4BGHlK8xt76Y81Alp4dbt.jpg",
      url: "https://www.youtube.com/watch?v=COv52Qyctws"
    },
    {
      title: "Avengers Endgame",
      image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
      url: "https://www.youtube.com/watch?v=TcMBFSGVi1c"
    },
    {
      title: "Avatar",
      image: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
      url: "https://www.youtube.com/watch?v=5PSNL1qE6VY"
    },
    {
      title: "Interstellar",
      image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
      url: "https://www.youtube.com/watch?v=zSWdZVtXT7E"
    }
  ],

  "Telugu Movies": [
    {
    title: "Salaar",
    image: salaar,
    url: "https://www.youtube.com/watch?v=4GPvYMKtrtI"
  },
  {
    title: "Pushpa",
    image: pushpa,
    url: "https://www.youtube.com/watch?v=Q1NKMPhP8PY"
  },
    {
  title: "Baahubali: The Beginning",
  image: "https://upload.wikimedia.org/wikipedia/en/5/5f/Baahubali_The_Beginning_poster.jpg",
  url: "https://www.youtube.com/watch?v=sOEg_YZQsTI"
},
{
  title: "Baahubali: The Conclusion",
  image: bahubali2,
  url: "https://www.youtube.com/watch?v=G62HrubdD6o"
},
{
  title: "Ala Vaikunthapurramuloo",
  image: ala,
  url: "https://www.youtube.com/watch?v=SkENAjfVoNI"
},
{
  title: "Eega",
  image: eega,
  url: "https://www.youtube.com/watch?v=4EJf0h5kM5A"
},
{
  title: "War",
  image: war,
  url: "https://www.youtube.com/watch?v=tQ0mzXRk-oM"
},
{
  title: "KGF Chapter 2",
  image: kgf,
  url: "https://www.youtube.com/watch?v=JKa05nyUmuQ"
}
  ],

  "Hindi Movies": [
     {
    title: "Pathaan",
    image: pathaan,
    url: "https://www.youtube.com/watch?v=vqu4z34wENw"
  },
    {
      title: "War",
      image: "https://image.tmdb.org/t/p/w500/8j58iEBw9pOXFD2L0nt0ZXeHviB.jpg",
      url: "https://www.youtube.com/watch?v=tQ0mzXRk-oM"
    },
    {
  title: "Dangal",
  image: "https://upload.wikimedia.org/wikipedia/en/9/99/Dangal_Poster.jpg",
  url: "https://www.youtube.com/watch?v=x_7YlGv9u1g"
},
{
  title: "3 Idiots",
  image: "https://upload.wikimedia.org/wikipedia/en/d/df/3_idiots_poster.jpg",
  url: "https://www.youtube.com/watch?v=K0eDlFX9GMc"
}
  ],

  "English Movies": [
    {
      title: "Inception",
      image: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
      url: "https://www.youtube.com/watch?v=YoHD9XEInc0"
    },
    {
      title: "The Dark Knight",
      image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      url: "https://www.youtube.com/watch?v=EXeTwQWrcwY"
    },
    {
      title: "Titanic",
      image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
      url: "https://www.youtube.com/watch?v=kVrqfYjkTdQ"
    },
    {
  title: "Jurassic Park",
  image: "https://upload.wikimedia.org/wikipedia/en/e/e7/Jurassic_Park_poster.jpg",
  url: "https://www.youtube.com/watch?v=lc0UehYemQA"
}
  ],

  "Korean Movies": [
    {
      title: "Parasite",
      image: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
      url: "https://www.youtube.com/watch?v=SEUXfv87Wpk"
    },
    {
      title: "Train to Busan",
      image: "https://image.tmdb.org/t/p/w500/3H1WFCuxyNRP35oiL2qqwhAXxc0.jpg",
      url: "https://www.youtube.com/watch?v=pyWuHv2-Abk"
    }
  ],

  "Most Recommended": [
    {
      title: "The Matrix",
      image: "https://image.tmdb.org/t/p/w500/aOIuZAjPaRIE6CMzbazvcHuHXDc.jpg",
      url: "https://www.youtube.com/watch?v=vKQi3bBA1y8"
    },
    {
      title: "Gladiator",
      image: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
      url: "https://www.youtube.com/watch?v=owK1qxDselE"
    }
  ]
};
function Movies() {
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <div style={{ padding: "20px", background: "black", color: "white" }}>
      <h1>🎬 Movie Streaming</h1>

      {selectedMovie && (
        <div style={{ marginBottom: "30px" }}>
          <ReactPlayer url={selectedMovie} controls width="100%" height="500px" />
        </div>
      )}

      {Object.keys(categories).map((category, index) => (
        <div key={index} style={{ marginBottom: "40px" }}>
          <h2>{category}</h2>

          <div
            style={{
              display: "flex",
              overflowX: "auto",
              gap: "15px",
              padding: "10px"
            }}
          >
            {categories[category].map((movie, i) => (
              <div
                key={i}
                style={{ minWidth: "180px", cursor: "pointer", textAlign: "center" }}
                onClick={() => setSelectedMovie(movie.url)}
              >
                <img
                  src={movie.image}
                  alt={movie.title}
                  style={{
                    width: "180px",
                    height: "260px",
                    objectFit: "cover",
                    borderRadius: "6px"
                  }}
                />
                <p>{movie.title}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Movies;