import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Settings, SkipBack, SkipForward } from 'lucide-react';

export default function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onTimeUpdate = () => setCurrentTime(video.currentTime);
    const onLoadedMetadata = () => setDuration(video.duration);
    const onEnded = () => setIsPlaying(false);

    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('ended', onEnded);

    return () => {
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('ended', onEnded);
    };
  }, []);

  const resetHideTimer = () => {
    setShowControls(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    if (isPlaying) {
      hideTimer.current = setTimeout(() => setShowControls(false), 3000);
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) { video.pause(); } else { video.play().catch(() => {}); }
    setIsPlaying(!isPlaying);
    resetHideTimer();
  };

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const time = parseFloat(e.target.value);
    video.currentTime = time;
    setCurrentTime(time);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const changeVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const vol = parseFloat(e.target.value);
    video.volume = vol;
    setVolume(vol);
    setIsMuted(vol === 0);
  };

  const toggleFullscreen = () => {
    const container = containerRef.current;
    if (!container) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      container.requestFullscreen();
    }
  };

  const skip = (seconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + seconds));
  };

  const changeSpeed = (speed: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = speed;
    setPlaybackRate(speed);
    setShowSettings(false);
  };

  const formatTime = (t: number) => {
    if (isNaN(t)) return '0:00';
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="video-player" ref={containerRef} onMouseMove={resetHideTimer} onMouseLeave={() => isPlaying && setShowControls(false)}>
      <div className="video-placeholder" onClick={togglePlay}>
        <div className="video-cinema-bg" />
        <video ref={videoRef} className="video-element" preload="metadata" />
        {!isPlaying && (
          <div className="video-play-overlay">
            <div className="big-play-btn"><Play size={48} fill="white" /></div>
          </div>
        )}
      </div>
      <div className={`video-controls ${showControls ? 'visible' : ''}`}>
        <div className="progress-bar-container">
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
            <input type="range" min={0} max={duration || 0} step={0.1} value={currentTime} onChange={seek} className="progress-slider" />
          </div>
        </div>
        <div className="controls-row">
          <div className="controls-left">
            <button className="ctrl-btn" onClick={() => skip(-10)}><SkipBack size={20} /></button>
            <button className="ctrl-btn play-btn" onClick={togglePlay}>{isPlaying ? <Pause size={24} fill="white" /> : <Play size={24} fill="white" />}</button>
            <button className="ctrl-btn" onClick={() => skip(10)}><SkipForward size={20} /></button>
            <div className="volume-control">
              <button className="ctrl-btn" onClick={toggleMute}>{isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}</button>
              <input type="range" min={0} max={1} step={0.01} value={isMuted ? 0 : volume} onChange={changeVolume} className="volume-slider" />
            </div>
            <span className="time-display">{formatTime(currentTime)} / {formatTime(duration)}</span>
          </div>
          <div className="controls-right">
            <div className="settings-container">
              <button className="ctrl-btn" onClick={() => setShowSettings(!showSettings)}><Settings size={20} /></button>
              {showSettings && (
                <div className="settings-menu">
                  <div className="settings-title">Playback Speed</div>
                  {[0.5, 0.75, 1, 1.25, 1.5, 2].map(s => (
                    <button key={s} className={`settings-item ${playbackRate === s ? 'active' : ''}`} onClick={() => changeSpeed(s)}>{s}x</button>
                  ))}
                </div>
              )}
            </div>
            <button className="ctrl-btn" onClick={toggleFullscreen}><Maximize size={20} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
