import React, { useState } from "react";
import "./Podcasts.css";

const podcasts = {
  English: [
    {
      title: "Tech Talk",
      img: "https://images.unsplash.com/photo-1589903308904-1010c2294adc",
      audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    },
    {
      title: "Business Insights",
      img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
      audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
    }
  ],

  Telugu: [
    {
      title: "Telugu Stories",
      img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
    },
    {
      title: "Startup Telugu",
      img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
      audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
    }
  ],

  Hindi: [
   {
  title: "Motivation Hindi",
  img: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600",
  audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3"
},
    {
      title: "Bollywood Talks",
      img: "https://images.unsplash.com/photo-1518600506278-4e8ef466b810",
      audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3"
    }
  ],

  Korean: [
    {
      title: "K-Pop Talk",
      img: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2",
      audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3"
    }
  ],

  Spanish: [
    {
      title: "Spanish Culture",
      img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745",
      audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3"
    }
  ]
};

function Podcasts() {
  const [currentPodcast, setCurrentPodcast] = useState(null);

  return (
    <div className="podcast-page">

      <h1>🎙 Podcasts</h1>

      {Object.keys(podcasts).map((language, index) => (
        <div key={index} className="podcast-section">

          <h2>{language} Podcasts</h2>

          <div className="podcast-row">
            {podcasts[language].map((pod, i) => (
              <div
                className="podcast-card"
                key={i}
                onClick={() => setCurrentPodcast(pod)}
              >
                <img src={pod.img} alt="" />
                <p>{pod.title}</p>
              </div>
            ))}
          </div>

        </div>
      ))}

      {/* Podcast Player */}
      {currentPodcast && (
        <div className="podcast-player">

          <img src={currentPodcast.img} alt="" />

          <div>
            <h4>{currentPodcast.title}</h4>
            <p>Now Playing</p>
          </div>

          <audio controls autoPlay>
            <source src={currentPodcast.audio} type="audio/mp3" />
          </audio>

        </div>
      )}

    </div>
  );
}

export default Podcasts;