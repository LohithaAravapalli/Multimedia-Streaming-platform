import React from "react";

function GlobalPlayer({ media }) {

  if (!media) return null;

  return (
    <div style={{
      position: "fixed",
      bottom: "0",
      left: "0",
      right: "0",
      background: "#181818",
      color: "white",
      display: "flex",
      alignItems: "center",
      gap: "20px",
      padding: "10px 20px",
      borderTop: "1px solid #333"
    }}>

      <img
        src={media.image}
        alt=""
        style={{ width: "50px", height: "50px", borderRadius: "5px" }}
      />

      <div>
        <h4>{media.title}</h4>
        <p>{media.type}</p>
      </div>

      {media.type === "movie" ? (
        <iframe
          width="300"
          height="80"
          src={media.url}
          title="player"
        />
      ) : (
        <audio controls autoPlay>
          <source src={media.url} type="audio/mp3" />
        </audio>
      )}

    </div>
  );
}

export default GlobalPlayer;