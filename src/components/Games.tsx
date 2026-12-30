import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MessageCircle, Pause, Play } from 'lucide-react';
import { GAMES, GTA_TRAILER, QUOTE_URLS } from '../data/site';

const VIDEO_RATIO = 16 / 9;
const TRAILER_SRC =
  `https://www.youtube-nocookie.com/embed/${GTA_TRAILER.youtubeId}` +
  `?autoplay=1&mute=1&controls=0&loop=1&playlist=${GTA_TRAILER.youtubeId}` +
  '&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0&cc_load_policy=0';

type VideoSize = {
  width: number;
  height: number;
};

export function Games() {
  const sectionRef = useRef<HTMLElement>(null);
  const [showVideo, setShowVideo] = useState(false);
  const [videoPaused, setVideoPaused] = useState(false);
  const [videoSize, setVideoSize] = useState<VideoSize>({ width: 0, height: 0 });
  const videoActive = showVideo && !videoPaused;

  // Load the trailer only when the section is close to the viewport.
  // Data-saver visitors can start it with the Play background button.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;

    if (connection?.saveData) return;

    if (!('IntersectionObserver' in window)) {
      setShowVideo(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShowVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: '500px 0px' },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Size the 16:9 iframe so it always covers the full section, on every screen.
  useEffect(() => {
    if (!videoActive) return;
    const section = sectionRef.current;
    if (!section) return;

    const updateSize = () => {
      const box = section.getBoundingClientRect();
      if (!box.width || !box.height) return;

      // Add a small safety margin so late font or layout changes never show an edge.
      const width = box.width + 64;
      const height = box.height + 64;

      if (width / height > VIDEO_RATIO) {
        setVideoSize({ width: Math.ceil(width), height: Math.ceil(width / VIDEO_RATIO) });
      } else {
        setVideoSize({ width: Math.ceil(height * VIDEO_RATIO), height: Math.ceil(height) });
      }
    };

    updateSize();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateSize);
      return () => window.removeEventListener('resize', updateSize);
    }

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(section);
    return () => resizeObserver.disconnect();
  }, [videoActive]);

  const handleToggleVideo = () => {
    if (!showVideo) {
      setShowVideo(true);
      setVideoPaused(false);
      return;
    }
    setVideoPaused((value) => !value);
  };

  return (
    <section
      ref={sectionRef}
      className={`section games-section${showVideo ? ' has-video' : ''}`}
      id="games"
      aria-labelledby="games-title"
    >
      <div className="games-media" aria-hidden="true">
        <div className="games-media-fallback" />
        {videoActive && videoSize.width > 0 && (
          <iframe
            className="games-video"
            src={TRAILER_SRC}
            title={`${GTA_TRAILER.title} — Rockstar Games (background video)`}
            style={{ width: videoSize.width, height: videoSize.height }}
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            tabIndex={-1}
          />
        )}
        <div className="games-scrim" />
      </div>

      <div className="container">
        <div className="section-head section-head--games">
          <div>
            <p className="eyebrow">
              <span className="section-no">02</span>
              Game library
            </p>
            <h2 id="games-title">
              Already
              <br />
              <em>loaded.</em>
            </h2>
          </div>
          <div className="section-head-copy">
            <p>
              From open-world crime sagas to survival horror, your rental comes with a
              pre-installed lineup ready to play. No discs to carry. No setup at home.
            </p>
            <p className="games-trailer-note">
              <span className="games-trailer-dot" aria-hidden="true" />
              Scene set by the official GTA VI Launch Trailer from Rockstar Games.
            </p>
          </div>
        </div>

        <ul className="games-board">
          {GAMES.map((game, index) => (
            <li className="game-row" key={game.title}>
              <span className="game-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="game-title">{game.title}</span>
              <span className="game-tag">{game.genre}</span>
            </li>
          ))}
        </ul>

        <div className="games-foot">
          <p>And many more...</p>
          <div className="games-foot-links">
            <button
              type="button"
              className="games-bg-toggle"
              aria-pressed={videoActive}
              onClick={handleToggleVideo}
            >
              {videoActive ? (
                <Pause size={15} aria-hidden="true" />
              ) : (
                <Play size={15} aria-hidden="true" />
              )}
              {videoActive ? 'Pause background' : 'Play background'}
            </button>
            <a
              className="games-trailer-link"
              href={GTA_TRAILER.watchUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Play size={15} aria-hidden="true" />
              Watch official trailer
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={QUOTE_URLS.games} target="_blank" rel="noreferrer">
              <MessageCircle size={16} aria-hidden="true" />
              Ask for today&apos;s list
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
