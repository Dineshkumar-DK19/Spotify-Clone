import React from "react";
import { assets } from "../../../SpotifyClone-main/src/assets/assets";

import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const nav = useNavigate()
  return (
    <div >
      <div className="navmain">
      <div className='navbartop'>
        <div className="navicon">
          <div className="navigatebut">
            <img style={{cursor:"pointer"}}  onClick={()=> nav(-1)}     src={assets.arrow_left} alt="" />
          </div>
          <div className="navigatebut">
            <img style={{cursor:"pointer"}}  onClick={()=> nav(1)}   src={assets.arrow_right} alt="" />
          </div>
        </div>
        <div className="navpremium">
          <div>
            <button className="navbutton">Explore Premium</button>
          </div>
          <div>
            <button className="navbutton" style={{color:"white",background:"black"}}>Install App</button>
          </div>
          <div></div><div className="profile">DK</div>
        </div>
      </div>

      <div className="navbarbottom">
      <div>
            <button className="navbutton">All</button>
          </div>
          <div>
            <button className="navbutton" style={{color:"white",background:"black"}}>Music</button>
          </div>
          <div>
            <button className="navbutton" style={{color:"white",background:"black"}}>Podcasts</button>
          </div>

      </div>
      </div>

    </div>
  );
};

export default Navbar;
