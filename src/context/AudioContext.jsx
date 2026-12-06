import { useState, useEffect, useRef } from 'react';
import { AudioContext } from './AudioContextDefinition';



export const AudioProvider = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Initialize audio element
    audioRef.current = new Audio('/music/mokshamu-galada.mp3');
    audioRef.current.loop = true;

    // Cleanup on unmount
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const playAudio = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        // Fallback for autoplay restrictions
      });
      setIsPlaying(true);
    }
  };

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {
        // Fallback for autoplay restrictions
      });
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <AudioContext.Provider value={{ isPlaying, playAudio, toggleAudio }}>
      {children}
    </AudioContext.Provider>
  );
};


