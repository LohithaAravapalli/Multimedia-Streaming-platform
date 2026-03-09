import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Movies from "../pages/Movies";
import Music from "../pages/Music";
import Podcasts from "../pages/Podcasts";
import Player from "../pages/Player";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Search from "../pages/Search";
import Profile from "../pages/Profile";
import Favorites from "../pages/Favorites";
import Splash from "../components/Splash"
function AppRoutes() {
  return (
    <Routes>

      <Route path="/home" element={<Home />} />

      <Route path="/movies" element={<Movies />} />
      <Route path="/" element={<Splash/>}/>
      <Route path="/music" element={<Music />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/podcasts" element={<Podcasts />} />

      <Route path="/player/:id" element={<Player />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/search" element={<Search />} />

      <Route path="/profile" element={<Profile />} />

    </Routes>
  );
}

export default AppRoutes;