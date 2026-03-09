import React from "react";
import "./Music.css";

const library = [
  {
    title: "Your Likes",
    subtitle: "Auto playlist",
    img: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2"
  },
  {
    title: "LCD Soundsystem",
    subtitle: "Artist • 83.1K subscribers",
    img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce"
  },
  {
    title: "Wildcat Radio",
    subtitle: "Playlist • 25 songs",
    img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d"
  },
  {
    title: "RJD2",
    subtitle: "Artist • 22K subscribers",
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  },
  {
    title: "Ocean's Thirteen",
    subtitle: "Album • David Holmes",
    img: "https://images.unsplash.com/photo-1518600506278-4e8ef466b810"
  },
  {
    title: "Foster the People",
    subtitle: "Artist • 3.19M subscribers",
    img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745"
  },
  {
    title: "Phoenix",
    subtitle: "Artist • 188K subscribers",
    img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f"
  },
  {
    title: "Portugal. The Man",
    subtitle: "Artist • 724K subscribers",
    img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4"
  }
];

function Music() {
  return (
    <div className="music-layout">

      {/* Top Navbar */}
      <div className="music-navbar">
        <h2>🎵 Music</h2>

        <div className="nav-links">
          <span>Home</span>
          <span>Explore</span>
          <span className="active">Library</span>
          <span>Search</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button>Playlists</button>
        <button>Songs</button>
        <button>Albums</button>
        <button>Artists</button>
      </div>

      {/* Music Grid */}
      <div className="music-grid">
        {library.map((item, i) => (
          <div className="music-card" key={i}>
            <img src={item.img} alt="" />
            <h4>{item.title}</h4>
            <p>{item.subtitle}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Music;