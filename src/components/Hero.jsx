import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FiPlay, FiZap, FiTrendingUp, FiAward, FiStar } from 'react-icons/fi';
import Button from './UI/Button';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

function Hero({ player }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const bgImage = player?.hero?.backgroundImage || player?.hero?.image;
  const playerImage = player?.hero?.image;

  const quickStats = [
    { label: 'Goals', value: player?.stats?.goals || 0, icon: FiZap },
    { label: 'Assists', value: player?.stats?.assists || 0, icon: FiTrendingUp },
    { label: 'Apps', value: player?.stats?.appearances || 0, icon: FiAward }
  ];

  const renderBackground = () => {
    if (!bgImage) return null;
    return (
      <img
        src={bgImage}
        alt="Floodlit football stadium background"
        className="h-full w-full object-cover"
        loading="eager"
      />
    );
  };

  return (
    <section
      id="main-content"
      className="relative overflow-hidden min-h-screen flex items-center justify-center"
      aria-labelledby="hero-heading"
    >
      <Helmet>
        <title>{player?.name} | Football Portfolio</title>
        <meta
          name="description"
          content={`${player?.name} – ${player?.position} at ${player?.club}. Highlights, advanced stats, and career story.`}
        />
        <meta property="og:title" content={`${player?.name} | Football Portfolio`} />
        <meta
          property="og:description"
          content="Interactive football portfolio with highlights, stats, and a concise career narrative."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="absolute inset-0 -z-10 overflow-hidden">
        {renderBackground()}
        <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg/90 to-bg/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10" />
      </div>

      <div className="relative app-container z-10 pt-4 pb-12 lg:pt-8 lg:pb-20 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            className="lg:col-span-7 space-y-8"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-3">
              <div className="relative flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary shadow-glow-primary">
                <FiStar className="w-4 h-4 text-bg" />
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full glass-surface border border-white/10 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
                <span>{player?.club}</span>
                <span>·</span>
                <span>#{player?.number}</span>
                <span>·</span>
                <span>{player?.position}</span>
              </div>
            </div>

            <div className="space-y-6">
              <h1
                id="hero-heading"
                className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-tight"
              >
                <span className="block text-text overflow-hidden">
                  {(player?.name?.split(' ')[0] || 'Alejandro').split('').map((char, index) => (
                    <motion.span
                      key={`${player?.name}-first-${index}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{
                        duration: 0,
                        delay: index * 0.1 + 0.2,
                        ease: "linear"
                      }}
                      className="inline-block"
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </motion.span>
                  ))}
                </span>
                <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent overflow-hidden">
                  {(player?.name?.split(' ')[1] || 'Silva').split('').map((char, index) => (
                    <motion.span
                      key={`${player?.name}-last-${index}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{
                        duration: 0,
                        delay: index * 0.1 + 1.2, // Delay start of second word to follow first
                        ease: "linear"
                      }}
                      className="inline-block"
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </motion.span>
                  ))}
                </span>
              </h1>

              <p className="text-lg md:text-xl text-text-muted max-w-2xl leading-relaxed">
                {player?.bio ||
                  'Elite attacking midfielder crafting chances between the lines and delivering in the final third.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 text-sm">
              {[
                { label: 'Nationality', value: player?.nationality, icon: '🌍' },
                { label: 'Preferred Foot', value: player?.foot, icon: '⚽' },
                { label: 'Age', value: player?.age || '27', icon: '⭐' }
              ].map((item) => (
                <div
                  key={item.label}
                  className="px-4 py-3 rounded-xl glass-surface border border-white/5 min-w-[160px]"
                >
                  <p className="text-xs text-text-muted uppercase tracking-widest flex items-center gap-2 mb-1">
                    <span>{item.icon}</span>
                    {item.label}
                  </p>
                  <p className="text-lg font-semibold text-text">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button
                onClick={() => {
                  const el = document.getElementById('contact-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="shadow-glow-primary"
              >
                <span className="flex items-center gap-2 font-semibold">
                  <FiZap className="w-5 h-5" />
                  Schedule Consultation
                </span>
              </Button>
              <Button
                as="a"
                href="#highlights-section"
                variant="ghost"
                className="border border-white/20 hover:border-primary/60"
              >
                <FiPlay className="w-5 h-5 mr-2" />
                Watch Highlights
              </Button>
            </div>
          </motion.div>

          {/* Player image on the right */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div
              className="relative max-w-md mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-glow-primary/40 bg-bg-elevated"
            >
              {playerImage && (
                <img
                  src={playerImage}
                  alt={player?.name || 'Player in action'}
                  className="h-[420px] w-full object-cover"
                  loading="lazy"
                />
              )}

              {/* Dark gradient to make overlays readable */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/10 to-transparent" />

              {/* Top-left badge */}
              <div className="absolute top-4 left-4 flex items-center gap-3">
                <div className="flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br from-primary to-secondary text-bg font-black text-xl shadow-glow-primary">
                  {player?.number || 10}
                </div>
                <div className="px-3 py-1.5 rounded-full glass-surface border border-white/15 text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                  {player?.position || 'Attacking Midfielder'}
                </div>
              </div>

              {/* Bottom overlay with quick stats */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="rounded-2xl glass-surface border border-white/15 px-4 py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-text-muted mb-1">
                      Club
                    </p>
                    <p className="text-sm font-semibold text-text">
                      {player?.club}
                    </p>
                  </div>
                  <div className="flex gap-4">
                    {quickStats.slice(0, 2).map((stat) => (
                      <div key={stat.label} className="text-right">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-text-muted">
                          {stat.label}
                        </p>
                        <p className="text-lg font-bold text-text">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

