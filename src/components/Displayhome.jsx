import React from "react";
import Navbar from "./Navbar";
import { albumsData, songsData } from "../assets/assets";
import AlbumItems from "./Albumitems";
import SongItems from "./SongItems";

const DisplayHome = () => {
  return (
    <>
      <div className="verticalscroll">
        <Navbar />
        <h1 style={{ marginLeft: "16px" }}>Your Top Playlist</h1>
        <div className="albumitems">
          {albumsData.map((item, index) => (

            <AlbumItems
              key={index}
              name={item.name}
              desc={item.desc}
              id={item.id}
              image={item.image}
            />

          ))}
        </div>
        <h1 style={{ marginLeft: "16px" }}>Recently Played</h1>
        <div className="albumitems">
          {songsData.map((item, index) => (
            <SongItems
              key={index}
              name={item.name}
              desc={item.desc}
              id={item.id}
              image={item.image}
            />
          ))}
        </div>

      </div>
    </>
  );
};

export default DisplayHome;
