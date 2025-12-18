import React from "react";
import { useNavigate } from 'react-router-dom';

const AlbumItems = (props) => {

  const nav = useNavigate()
  return (
    <div className="itemcard" onClick={()=>nav(`/album/${props.id+1}`)}>
      <img className="albumimage" src={props.image} alt="" />
      <p className="albumname">{props.name}</p>
      <p className="albumdesc">{props.desc}</p>
    </div>
  );
};

export default AlbumItems;
