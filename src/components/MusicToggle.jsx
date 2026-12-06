import { useEffect, useRef, useState } from 'react';
import './MusicToggle.css';

/* 背景音乐开关：默认不自动播放，记住用户上次的选择 */
const AUDIO_SRC = '/bgm.mp3';
const TARGET_VOLUME = 0.32;
const STORAGE_KEY = 'ym-bgm';

export default function MusicToggle() {
  const audioRef = useRef(null);
  const fadeRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  /* 音量淡入，避免一上来就吵 */
  const fadeTo = (to, done) => {
    const el = audioRef.current;
    if (!el) return;
    window.clearInterval(fadeRef.current);
    const step = (to - el.volume) / 24;
    fadeRef.current = window.setInterval(() => {
      if (!audioRef.current) return;
      const next = audioRef.current.volume + step;
      if ((step > 0 && next >= to) || (step < 0 && next <= to) || step === 0) {
        audioRef.current.volume = Math.max(0, Math.min(1, to));
        window.clearInterval(fadeRef.current);
        if (done) done();
      } else {
        audioRef.current.volume = Math.max(0, Math.min(1, next));
      }
    }, 60);
  };

  const start = () => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = 0;
    const p = el.play();
    if (p && p.then) {
      p.then(() => {
        setPlaying(true);
        fadeTo(TARGET_VOLUME);
        localStorage.setItem(STORAGE_KEY, 'on');
      }).catch(() => setPlaying(false));
    }
  };

  const stop = () => {
    const el = audioRef.current;
    if (!el) return;
    fadeTo(0, () => {
      el.pause();
      setPlaying(false);
      localStorage.setItem(STORAGE_KEY, 'off');
    });
  };

  /* 只有上次主动打开过的访客，这次才自动续播 */
  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) !== 'on') return undefined;
    const t = window.setTimeout(start, 800);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} loop preload="none" />

      <button
        type="button"
        className={`music-toggle${playing ? ' is-on' : ''}`}
        onClick={playing ? stop : start}
        aria-pressed={playing}
        aria-label={playing ? 'Turn off background music' : 'Turn on background music'}
        title={playing ? 'Music on — click to mute' : 'Play background music'}
      >
        <span className="music-icon" aria-hidden="true">♪</span>
        <span className="music-text">{playing ? 'Music On' : 'Music Off'}</span>
        <span className="music-bars" aria-hidden="true">
          <i /><i /><i />
        </span>
      </button>
    </>
  );
}