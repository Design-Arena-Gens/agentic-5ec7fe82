import clsx from 'clsx';
import type { CSSProperties, SVGProps } from 'react';

type Mix = {
  title: string;
  description: string;
  icon: string;
  accent: string;
  mood: string;
  tracks: {
    title: string;
    artist: string;
    duration: string;
  }[];
};

type LiveSession = {
  artist: string;
  stage: string;
  startIn: string;
  listeners: string;
  tags: string[];
};

const dailyMixes: Mix[] = [
  {
    title: 'Aurora Vibes',
    description: 'Dreamy electronica and shimmering synth-scapes for nocturnal focus.',
    icon: '🌌',
    accent: 'rgba(33, 161, 241, 0.52)',
    mood: 'Midnight energy',
    tracks: [
      { title: 'Celestial Bloom', artist: 'Nova Drift', duration: '3:48' },
      { title: 'Skyline Echo', artist: 'Luminous', duration: '4:06' },
      { title: 'Afterglow', artist: 'Halcyon', duration: '3:41' }
    ]
  },
  {
    title: 'Pulse Theory',
    description: 'Hi-fi house rhythms and kinetic bass designed for movement.',
    icon: '💿',
    accent: 'rgba(30, 215, 96, 0.52)',
    mood: 'Elevated tempo',
    tracks: [
      { title: 'Gravity Loop', artist: 'Axis', duration: '2:58' },
      { title: 'Chromatic Rush', artist: 'Aviary', duration: '4:28' },
      { title: 'Pulsewave', artist: 'Citylight', duration: '3:22' }
    ]
  },
  {
    title: 'Neon Shore',
    description: 'Sunset guitars and coastal R&B for relaxed twilight sessions.',
    icon: '🌴',
    accent: 'rgba(99, 102, 241, 0.5)',
    mood: 'Golden hour',
    tracks: [
      { title: 'Tidal Motion', artist: 'Harbor', duration: '3:11' },
      { title: 'Sundown Drive', artist: 'Azure Line', duration: '3:57' },
      { title: 'Moonlit Stride', artist: 'Soft Fall', duration: '4:18' }
    ]
  },
  {
    title: 'Lofi Bloom',
    description: 'Warm vinyl textures and analogue beats to ease into focus.',
    icon: '🌿',
    accent: 'rgba(244, 114, 182, 0.45)',
    mood: 'Cloudlike calm',
    tracks: [
      { title: 'Petal Drift', artist: 'Koyo', duration: '2:44' },
      { title: 'Soft Static', artist: 'Juniper', duration: '2:58' },
      { title: 'Echo Bloom', artist: 'City Sleep', duration: '3:07' }
    ]
  }
];

const marqueeItems = [
  'Fresh drops from Luna Waves',
  'Live mastering in 22 minutes',
  'Collaborative playlists unlocked',
  'Spatial audio ready rooms',
  'Curated for your circadian rhythm'
];

const liveSessions: LiveSession[] = [
  {
    artist: 'Luna Waves',
    stage: 'Nebula Stage',
    startIn: 'Live now',
    listeners: '18.4k tuned in',
    tags: ['Synthwave', 'Immersive', 'Spatial']
  },
  {
    artist: 'Solstice Collective',
    stage: 'Sundial Atrium',
    startIn: 'Starts in 22m',
    listeners: '9.8k waiting',
    tags: ['Organic house', 'Hybrid set']
  },
  {
    artist: 'Echo Bloom',
    stage: 'Aurora Chamber',
    startIn: 'Begins 45m',
    listeners: '3.2k reminders',
    tags: ['Lo-fi', 'Visuals']
  }
];

const queue = [
  { title: 'Chromatic Tide', artist: 'Mira Felix', duration: '4:03' },
  { title: 'Luminous Air', artist: 'Northwave', duration: '3:37' },
  { title: 'Particle Drift', artist: 'Midnight Arcade', duration: '2:56' }
];

const PlayIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
    <path
      d="M11.5 8.8a1 1 0 0 1 1.5-.87l11 6.38a1 1 0 0 1 0 1.74l-11 6.38a1 1 0 0 1-1.5-.87z"
      fill="currentColor"
    />
  </svg>
);

const SkipIcon = ({ direction, ...props }: { direction: 'left' | 'right' } & SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
    <path
      d={
        direction === 'left'
          ? 'M22.5 8.5a1 1 0 0 1 1 1v12.99a1 1 0 0 1-1.5.87L12 17.97v4.52a1 1 0 0 1-2 0V9.5a1 1 0 0 1 2 0v4.52l10.5-5.39a1 1 0 0 1 .5-.13z'
          : 'M9.5 23.5a1 1 0 0 1-1-1V9.51a1 1 0 0 1 1.5-.87L20 14.03V9.5a1 1 0 0 1 2 0v12.99a1 1 0 0 1-2 0v-4.52l-10.5 5.39a1 1 0 0 1-.5.13z'
      }
      fill="currentColor"
    />
  </svg>
);

const HeartIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
    <path
      d="M16 26s-8-5.28-8-11.2S11.6 6 16 9.6C20.4 6 24 10.08 24 14.8S16 26 16 26z"
      fill="currentColor"
    />
  </svg>
);

const ArrowRightIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path
      d="M5 12a1 1 0 0 1 1-1h9.58l-3.3-3.29a1 1 0 1 1 1.42-1.42l5 5a1 1 0 0 1 0 1.42l-5 5a1 1 0 1 1-1.42-1.42L15.58 13H6a1 1 0 0 1-1-1z"
      fill="currentColor"
    />
  </svg>
);

const SparkleIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path
      d="M12 3l1.9 4.67L18 9.6l-4.1 1.93L12 16l-1.9-4.47L6 9.6l4.1-1.93L12 3zm7.5 10l1.1 2.7 2.4 1.1-2.4 1.13-1.1 2.67-1.1-2.67-2.4-1.13 2.4-1.1 1.1-2.7zm-15 0l1.1 2.7 2.4 1.1-2.4 1.13-1.1 2.67-1.1-2.67-2.4-1.13 2.4-1.1 1.1-2.7z"
      fill="currentColor"
    />
  </svg>
);

const Equalizer = () => (
  <div className="equalizer" aria-hidden="true">
    <span className="eq-bar" />
    <span className="eq-bar" />
    <span className="eq-bar" />
  </div>
);

export default function HomePage() {
  return (
    <main className="app-shell">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-subtitle">
            <SparkleIcon width={18} height={18} />
            Aurora Sessions
          </span>
          <h1 className="hero-title">Flow through a Spotify-inspired universe of motion.</h1>
          <p className="hero-description">
            Discover adaptive playlists and cinematic live rooms engineered to move with your day. Crafted with layered
            gradients, organic loops, and a living equalizer that responds in real-time.
          </p>
          <div className="hero-cta">
            <a className="btn-primary" href="#mixes">
              Start listening
              <ArrowRightIcon width={18} height={18} />
            </a>
            <a className="btn-secondary" href="#live">
              Join live session
              <SparkleIcon width={18} height={18} />
            </a>
          </div>
          <div className="floating-marquee" aria-hidden="true">
            <div className="marquee-track">
              {[...marqueeItems, ...marqueeItems].map((item, index) => (
                <span className="marquee-item" key={`${item}-${index}`}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="playing-card">
            <div className="playing-header">
              <div className="playing-details">
                <div className="playing-meta">
                  <span>Now playing</span>
                  <span>Release Radar</span>
                </div>
                <h2 className="playing-title">Midnight Bloom</h2>
                <span className="playing-artist">Luna Waves · feat. Sol</span>
              </div>
              <div>
                <Equalizer />
                <div className="equalizer-label">Live mastering</div>
              </div>
            </div>
            <div className="playing-controls">
              <div className="playback-buttons">
                <button className="control-btn" aria-label="Previous track">
                  <SkipIcon direction="left" width={22} height={22} />
                </button>
                <button className={clsx('control-btn', 'primary')} aria-label="Play track">
                  <PlayIcon width={22} height={22} />
                </button>
                <button className="control-btn" aria-label="Next track">
                  <SkipIcon direction="right" width={22} height={22} />
                </button>
              </div>
              <div className="playback-timeline">
                <div className="timeline-track">
                  <div className="timeline-progress" />
                </div>
                <div className="timeline-timecode">
                  <span>01:24</span>
                  <span>03:58</span>
                </div>
              </div>
              <button className="control-btn" aria-label="Add to favorites">
                <HeartIcon width={20} height={20} />
              </button>
            </div>
          </div>
          <div className="hero-queue" aria-label="Upcoming queue">
            <div className="hero-queue-header">
              <div>
                <p className="hero-queue-title">Up next</p>
                <p className="session-meta">Refined by crowd energy</p>
              </div>
              <span className="badge">Adaptive mode</span>
            </div>
            <div className="hero-queue-list">
              {queue.map((item) => (
                <div className="queue-item" key={item.title}>
                  <div className="queue-track">
                    <span className="queue-title">{item.title}</span>
                    <span className="queue-artist">{item.artist}</span>
                  </div>
                  <span className="queue-duration">{item.duration}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="glass-panel" id="mixes">
        <header className="section-header">
          <div>
            <h2 className="section-title">Daily animated mixes</h2>
            <p className="section-subtitle">Generated in real-time from your listening constellations.</p>
          </div>
          <a className="btn-secondary" href="#">
            Explore all
            <ArrowRightIcon width={16} height={16} />
          </a>
        </header>
        <div className="mix-grid">
          {dailyMixes.map((mix) => (
            <article
              className="mix-card"
              key={mix.title}
              style={{ '--accent': mix.accent } as CSSProperties & { '--accent'?: string }}
              aria-label={`${mix.title} playlist`}
            >
              <div className="mix-card-header">
                <span className="mix-card-icon" aria-hidden="true">
                  {mix.icon}
                </span>
                <span className="section-subtitle">{mix.mood}</span>
              </div>
              <div>
                <h3 className="mix-card-title">{mix.title}</h3>
                <p className="mix-card-description">{mix.description}</p>
              </div>
              <div className="mix-card-tracks">
                {mix.tracks.map((track) => (
                  <div className="mix-track" key={track.title}>
                    <span>{track.title}</span>
                    <span>
                      {track.artist} · {track.duration}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="glass-panel" id="live">
        <header className="section-header">
          <div>
            <h2 className="section-title">Live sessions</h2>
            <p className="section-subtitle">Tune into audio-reactive rooms with global listeners.</p>
          </div>
          <a className="btn-secondary" href="#">
            View schedule
            <ArrowRightIcon width={16} height={16} />
          </a>
        </header>
        <div className="sessions-grid">
          {liveSessions.map((session) => (
            <article className="session-card" key={session.artist}>
              <header className="session-header">
                <div>
                  <h3 className="session-artist">{session.artist}</h3>
                  <p className="session-meta">Streaming from {session.stage}</p>
                </div>
                <span className="badge">{session.startIn}</span>
              </header>
              <ul className="mix-card-tracks">
                <li className="mix-track">
                  <span>Listeners</span>
                  <span>{session.listeners}</span>
                </li>
                <li className="mix-track">
                  <span>Tags</span>
                  <span>{session.tags.join(' · ')}</span>
                </li>
              </ul>
              <footer className="session-footer">
                <button className="btn-primary" type="button">
                  Enter room
                  <ArrowRightIcon width={16} height={16} />
                </button>
                <button className="btn-secondary" type="button">
                  Remind me
                </button>
              </footer>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>Crafted with motion-first design · 2024</span>
        <a href="https://www.spotify.com" rel="noreferrer" target="_blank">
          Inspired by Spotify®
        </a>
      </footer>
    </main>
  );
}
