import ReactPlayer from "react-player";

function VideoPlayer({ url }) {
  return (
    <div>
      <ReactPlayer url={url} controls width="100%" />
    </div>
  );
}

export default VideoPlayer;