import React, { useContext } from "react";
import { assets } from "/src/assets/assets";
import { PlayerContext } from "../../context/Playercontext";

const Footer = () => {
  const { play, pause, seekBar, seekmove,seekBg, playStatus, track, time ,next,prev} =
    useContext(PlayerContext);
  return (
    <div className="footer">
      <div className="currentsong">
        <img className="footerimg" src={track.image} alt="" />
        <div className="songdesc">
          <p style={{ fontWeight: "bold" }}>{track.name}</p>
          <p>{track.desc.slice(0, 16) + "..."}</p>
        </div>
      </div>

      <div className="seekmenu">
        <div className="footseek">
          <img src={assets.shuffle_icon} alt="" />
          <img src={assets.prev_icon} onClick = {prev} style={{cursor:"pointer"}} alt="" />

          {playStatus ? (
            <img
              onClick={pause}
              src={assets.pause_icon}
              style={{ cursor: "pointer" }}
              alt=""
            />
          ) : (
            <img
              onClick={play}
              src={assets.play_icon}
              style={{ cursor: "pointer" }}
              alt=""
            />
          )}

          <img src={assets.next_icon} onClick = {next}  style={{cursor:"pointer"}} alt="" />
          <img src={assets.loop_icon}  alt="" />
        </div>
        <div>
          <div className="seektime">
            <div >
              {time.currentTime.minute}:{time.currentTime.second}
            </div>
                <div ref={seekBg} className="seekbg"  onClick={seekmove}>

                        <div ref={seekBar} className="seekbar">
                        </div>
                        <div className="seekcircle"></div>

                </div>
            <div>
              {time.totalTime.minute}:{time.totalTime.second}
            </div>
          </div>
        </div>
      </div>

      <div className="footrigth">
        <img src={assets.play_icon} alt="" />
        <img src={assets.mic_icon} alt="" />
        <img src={assets.queue_icon} alt="" />
        <img src={assets.speaker_icon} alt="" />
        <img src={assets.volume_icon} alt="" />
        <div className="volumebar"></div>
        <img src={assets.mini_player_icon} alt="" />
        <img src={assets.zoom_icon} alt="" />
      </div>
    </div>
  );
};

export default Footer;
