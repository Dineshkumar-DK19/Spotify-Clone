import React, { useContext } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Display from "./Display";
import { PlayerContext } from "../../context/Playercontext";
import SongItems from "./SongItems";


const Home = () => {
  const {audioRef,track} =  useContext(PlayerContext)



  return (
    <div>
      <div style={{ display: "flex" ,overflowY:"none"}}>
        <Sidebar />
        <div className="navbar">
          <Display/>
        </div>
        <Footer />
        <audio ref={audioRef} src={track.file} preload="auto"></audio>
      </div>
    </div>
  );
};

export default Home;
