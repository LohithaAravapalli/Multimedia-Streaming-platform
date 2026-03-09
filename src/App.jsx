import { BrowserRouter } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRoutes from "./routes/AppRoutes";
import GlobalPlayer from "./components/GlobalPlayer";

function App() {

  const [media, setMedia] = useState(null);

  return (
    <BrowserRouter>

      <Navbar />

      <AppRoutes setMedia={setMedia} />

      <GlobalPlayer media={media} />

      <Footer />

    </BrowserRouter>
  );
}

export default App;