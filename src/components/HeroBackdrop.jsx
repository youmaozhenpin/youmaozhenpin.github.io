import { useEffect, useState } from 'react';
import './HeroBackdrop.css';

/* 会动的房屋画面：优先播放 public/hero-video.mp4，没有视频时自动用图片轮播 */
const VIDEO_SRC = '/hero-video.mp4';
const SLIDE_INTERVAL = 7000;

const SLIDES = [
  { src: '/img/products/seaside-villas.jpg', label: 'Seaside Villa Community' },
  { src: '/img/products/light-steel-villa.webp', label: 'Light Steel Villa' },
  { src: '/img/products/double-story-house.webp', label: 'Double Storey Modular House' },
  { src: '/img/products/expandable-container.webp', label: 'Expandable Container House' },
  { src: '/img/products/glass-office.webp', label: 'Glass Curtain Wall Office' },
];

export default function HeroBackdrop() {
  const [index, setIndex] = useState(0);
  const [hasVideo, setHasVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  /* 检测视频是否存在，存在则改用视频做背景 */
  useEffect(() => {
    let alive = true;
    fetch(VIDEO_SRC, { method: 'HEAD' })
      .then((res) => {
        if (alive && res.ok) setHasVideo(true);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  /* 视频已就绪或 1.2s 内仍未触发事件时，都切到视频层，避免一直停在 0 透明度 */
  useEffect(() => {
    if (!hasVideo) return undefined;
    const timer = window.setTimeout(() => setVideoReady(true), 1200);
    return () => window.clearTimeout(timer);
  }, [hasVideo]);

  useEffect(() => {
    if (hasVideo) return undefined;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % SLIDES.length),
      SLIDE_INTERVAL,
    );
    return () => window.clearInterval(timer);
  }, [hasVideo]);

  const playing = hasVideo && videoReady;

  return (
    <div className="hero-backdrop" aria-hidden="true">
      {!playing &&
        SLIDES.map((slide, i) => (
          <div key={slide.src} className={`hero-slide${i === index ? ' is-active' : ''}`}>
            <img
              src={slide.src}
              alt=""
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : 'low'}
            />
          </div>
        ))}

      {hasVideo && (
        <video
          className="hero-video"
          src={VIDEO_SRC}
          poster="/hero-video-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          style={{ opacity: videoReady ? 1 : 0 }}
          onCanPlay={() => setVideoReady(true)}
          onLoadedData={() => setVideoReady(true)}
          onError={() => setHasVideo(false)}
        />
      )}

      <div className="hero-scrim" />

      {!playing && (
        <div className="hero-slide-meta">
          <div className="hero-slide-label">{SLIDES[index].label}</div>
          <div className="hero-slide-dots">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                tabIndex={-1}
                className={`hero-dot${i === index ? ' is-active' : ''}`}
                onClick={() => setIndex(i)}
                aria-label={`Show ${slide.label}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}