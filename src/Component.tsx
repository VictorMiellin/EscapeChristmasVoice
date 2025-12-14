/**
 * VoiceMessagePlayer Component
 * 
 * A minimal, cyber-aesthetic voice message player.
 * Features:
 * - Glowing reactive circle visualizer
 * - Play/Pause controls
 * - Hacked/Encrypted UI aesthetics
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, Play, Pause, Lock, Activity, Radio } from 'lucide-react';
import { ScanlineOverlay, GlitchText, cn } from './components/ui/CyberComponents';

interface VoiceMessagePlayerProps {
  audioUrl?: string;
  className?: string;
}

export function VoiceMessagePlayer({
  audioUrl = "https://melee.design/EscapeChristmas/message.wav",
  className
}: VoiceMessagePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(audioUrl);
    audioRef.current = audio;

    const onLoadedMetadata = () => setDuration(audio.duration);
    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
    };
  }, [audioUrl]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const formatTimeAudio = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={cn(
      "relative flex h-full w-full flex-col bg-zinc-950 font-mono text-zinc-100 overflow-hidden select-none",
      className
    )}>
      <ScanlineOverlay />
      
      {/* Background Noise */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg className="h-full w-full">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>

      {/* Header */}
      <header className="absolute top-0 z-20 flex w-full justify-between border-b border-zinc-800 bg-zinc-950/80 px-4 py-3 text-xs backdrop-blur-sm">
        <div className="flex items-center gap-3 text-emerald-500/80">
          <div className="flex items-center gap-2">
            <Wifi className="h-3 w-3" />
            <span>ENCRYPTED_VPN_V4</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center w-full h-full">
        
        {/* Glowing Circle Visualizer */}
        <div className="relative flex items-center justify-center">
            {/* Outer Rings */}
            <motion.div 
                animate={{ 
                    scale: isPlaying ? [1, 1.1, 1] : 1,
                    opacity: isPlaying ? [0.3, 0.5, 0.3] : 0.2
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute h-64 w-64 rounded-full border border-emerald-500/20"
            />
            <motion.div 
                animate={{ 
                    scale: isPlaying ? [1, 1.2, 1] : 1,
                    opacity: isPlaying ? [0.2, 0.4, 0.2] : 0.1
                }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                className="absolute h-48 w-48 rounded-full border border-emerald-500/30"
            />
            
            {/* Core Circle & Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={togglePlay}
                className="relative z-20 flex h-32 w-32 items-center justify-center rounded-full border-2 border-emerald-500 bg-zinc-900/80 shadow-[0_0_30px_rgba(16,185,129,0.2)] transition-all hover:shadow-[0_0_50px_rgba(16,185,129,0.4)]"
            >
                {/* Audio Reactive Pulse */}
                {isPlaying && (
                    <motion.div
                        className="absolute inset-0 rounded-full bg-emerald-500/20"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                    />
                )}
                
                {isPlaying ? (
                    <Pause className="h-10 w-10 text-emerald-400 fill-current" />
                ) : (
                    <Play className="h-10 w-10 text-emerald-400 fill-current ml-1" />
                )}
            </motion.button>
        </div>

        {/* Status Text */}
        <div className="mt-12 flex flex-col items-center gap-2">
            <div className="flex items-center gap-2 text-emerald-500/80">
                {isPlaying ? (
                    <>
                        <Activity className="h-4 w-4 animate-pulse" />
                        <span className="text-xs font-bold tracking-[0.2em] animate-pulse">
                            DECODING AUDIO STREAM...
                        </span>
                    </>
                ) : (
                    <>
                         <Lock className="h-4 w-4" />
                         <span className="text-xs font-bold tracking-[0.2em] text-zinc-500">
                            SECURE MESSAGE WAITING
                         </span>
                    </>
                )}
            </div>
            
            <div className="font-mono text-[10px] text-zinc-600 tracking-widest mt-2">
                {formatTimeAudio(currentTime)} / {formatTimeAudio(duration || 0)}
            </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="relative z-10 p-4 text-center">
          <p className="text-[10px] text-zinc-700">
            SECURE CHANNEL ENCRYPTED <br />
            ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
          </p>
      </footer>
    </div>
  );
}

export default VoiceMessagePlayer;