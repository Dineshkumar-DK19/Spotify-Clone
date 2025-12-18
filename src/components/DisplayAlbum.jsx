import React, { useContext } from "react";
import Navbar from "./Navbar";
import { useParams } from "react-router-dom";
import { songsData, albumsData, assets } from "../assets/assets";
import { PlayerContext } from "../../context/Playercontext";

const DisplayAlbum = () => {
  const { id } = useParams();
  const albumId = albumsData[id -1];
  const bgcolor = albumId.bgColor;
  const { playId } = useContext(PlayerContext);

  return (
    <div
      className="verticalscrollalbum"
      style={{
        backgroundImage: `linear-gradient(to bottom,${bgcolor},#121212 80%)`,
        borderRadius: "8px",
        width: "100%",
      }}
    >
      <div className="album-list">
        <Navbar />
        <div className="albumdetails">
          <div>
            <img src={albumId.image} />
          </div>

          <div className="albuminfo">
            <p style={{ margin: "0px" }}>Playlist</p>
            <p className="albumtitle">{albumId.name}</p>
            <p style={{ margin: "8px 0px", marginTop: "4px" }}>
              {albumId.desc}
            </p>
            <p
              style={{
                display: "flex",
                gap: "8px",
                alignItems: "center",
                margin: "0px",
                marginBottom: "4px",
              }}
            >
              <img src={assets.spotify_logo} alt="" className="logo" />
              <b>Spotify</b> 45,12,769 likes | <b>53 Songs</b> | about 2hr 48
              min
            </p>
          </div>
        </div>
        <div>
          <div className="albumlist">
            <div
              style={{ display: "flex", gap: "24px", justifySelf: " start" }}
            >
              <p className="days2">#</p>
              <div style={{ justifySelf: "center" }}>
                {" "}
                <p>Title</p>
              </div>
              <p></p>
            </div>
            <p className="days">Album Name</p>
            <p className="days">Date Added</p>
            <img
              style={{ width: "24px", height: "24px" }}
              src={assets.clock_icon}
              alt=""
            />
          </div>
          <hr
            style={{ marginLeft: "16px", marginRight: "24px", color: "red" }}
          />

          {songsData.map((item, index) => (
            <div className="albumlists" onClick={() => playId(item.id)}>
              <div
                className="title"
                key={index}
                style={{ display: "flex", gap: "24px", justifySelf: " start" }}
              >
                <p className="days2">{index + 1}</p>
                <img
                  src={item.image}
                  style={{ width: "48px", height: "60px", borderRadius: "4px" }}
                />
                <p>{item.name}</p>
              </div>
              <p className="days">{albumId.name}</p>
              <p className="days">3 days ago</p>
              <p className="days1">{item.duration}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DisplayAlbum;
