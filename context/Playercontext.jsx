import { createContext, useRef, useState, useEffect } from "react";
import { songsData } from "../src/assets/assets";

export const PlayerContext = createContext();

const PlayerContextProvider = (props) => {
  const audioRef = useRef();
  const seekBg = useRef();
  const seekBar = useRef();

  const [track, setTrack] = useState(songsData[1]);
  const [playStatus, setPlayStatus] = useState(false);

  const [time, setTime] = useState({
    currentTime: { second: " --", minute: "-- " },
    totalTime: { second: " --", minute: "-- " },
  });

  useEffect(() => {
    setTimeout(() => {
      audioRef.current.ontimeupdate = () => {
        seekBar.current.style.width =
          (audioRef.current.currentTime / audioRef.current.duration) * 100 +
          "%";
        setTime({
          currentTime: {
            second: Math.floor(audioRef.current.currentTime % 60),
            minute: Math.floor(audioRef.current.currentTime / 60),
          },
          totalTime: {
            second: Math.floor(audioRef.current.duration % 60),
            minute: Math.floor(audioRef.current.duration / 60),
          },
        });


        if (Math.floor(audioRef.current.currentTime) === Math.floor (audioRef.current.duration))
          {
            setTrack(songsData[track.id + 1]);
            
            setPlayStatus(true);
            setTimeout(() => {
              audioRef.current.play().catch((err) => {
                console.error("Auto-play error:", err);
              });
            }, 100);
          }

      };
    }, 1000);
  }, [audioRef,track]);

  const play = () => {
    if (audioRef.current) {
      audioRef.current.play().catch((error) => {
        console.error("Playback failed:", error);
      });
      setPlayStatus(true);
    } else {
      console.error("audioRef.current is null");
    }
  };

  const pause = () => {
    audioRef.current.pause();
    setPlayStatus(false);
  };

  const playId = async (id) => {
    await setTrack(songsData[id]);
    await audioRef.current.play();
    setPlayStatus(true);
  };

  const prev = async () => {
    if (track.id > 0) {
      await setTrack(songsData[track.id - 1]);
      await audioRef.current.play();
      setPlayStatus(true);
    }
  };

  const next = async () => {
    if (track.id < songsData.length - 1) {
      await setTrack(songsData[track.id + 1]);
      await audioRef.current.play();
      setPlayStatus(true);
    }
  };

  const seekmove = async (e) => {
    console.log(e);
    audioRef.current.currentTime =
      (e.nativeEvent.offsetX / seekBg.current.offsetWidth) *
      audioRef.current.duration;
  };

  const playAuto = async () => {};

  const contextValue = {
    audioRef,
    seekBar,
    seekBg,
    track,
    playStatus,
    time,
    play,
    pause,
    setTrack,
    setTime,
    setPlayStatus,
    playId,
    next,
    prev,
    seekmove,
    playAuto,
  };

  return (
    <PlayerContext.Provider value={contextValue}>
      {props.children}
    </PlayerContext.Provider>
  );
};

export default PlayerContextProvider;
