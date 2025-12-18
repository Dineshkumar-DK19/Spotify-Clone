import React, { useContext } from "react";
import { PlayerContext } from "../../context/Playercontext";

const SongItems = (props) => {
  const { playId } = useContext(PlayerContext);

  return (
    <div className="itemcard" onClick={() => playId(props.id)}>
      <img className="songimage" src={props.image} alt="" />
      <p className="albumname">{props.name}</p>
      <p className="albumdesc">{props.desc}</p>
    </div>
  );
};

export default SongItems;
