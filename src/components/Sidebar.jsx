import React from "react";
import { assets } from "../../../SpotifyClone-main/src/assets/assets";
import {useNavigate} from 'react-router-dom'
const Home = () => {

  const nav = useNavigate()
  return (
    <div className="sidebar">
      <div className="home"  onClick={()=> nav('/')}>
        <div className="homeIcon">
          <img src={assets.home_icon} alt="" />
          <p>Home</p>
        </div>
        <div className="homeIcon">
          <img src={assets.search_icon} alt="" />
          <p>Search</p>
        </div>
      </div>

      <div className="library">
        <div className="yourlibrary">
          <div className="homeIcon">
            <img src={assets.stack_icon} alt="" />
            <p>Your Libray</p>
          </div>
          <div className="extra_icon">
            <div><img  src={assets.arrow_icon} alt="" /></div>
            <div><img  src={assets.plus_icon} alt="" /></div>
          </div>
        </div>
        <div className="playlist">
          <p1>Create your first Playlist</p1>
          <p2>it's easy we will help you</p2>
          <button>Create playlist</button>
        </div>
        <div className="playlist">
          <p1>Find some Podcasts to Follow</p1>
          <p2>we'll keep you update on new episodes</p2>
          <button>Browse Podcasts</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
