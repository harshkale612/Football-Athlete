import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiZap, FiStar, FiClock, FiEye } from 'react-icons/fi';
import ReactPlayer from 'react-player';
import Card from './UI/Card';
import Button from './UI/Button';
import Modal from './UI/Modal';
import useInViewAnimate from '../hooks/useInViewAnimate';

function HighlightsGrid({ highlights, limit }) {
  const [active, setActive] = useState(null);
  const { ref, inView } = useInViewAnimate();
  const items = limit ? highlights.slice(0, limit) : highlights;

  return (
    <section
      id="highlights-section"
      ref={ref}
      className="relative app-container py-12 sm:py-20"
      aria-labelledby="highlights-heading"
    >
      {/* Soft static background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/5 w-[420px] h-[420px] bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-8 right-1/4 w-[360px] h-[360px] bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg/30 to-bg" />
      </div>

      {/* Premium Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end mb-10"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
              <FiZap className="w-6 h-6 text-primary" />
            </div>
            <div className="px-4 py-2 rounded-full glass-surface border border-primary/30">
              <span className="text-xs font-black uppercase tracking-[0.3em] text-primary">
                Career Highlights
              </span>
            </div>
          </div>
          <h2
            id="highlights-heading"
            className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-none"
          >
            <span className="block text-text">Match</span>
            <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Highlights
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-text-muted leading-relaxed font-light">
            Decisive goals, assists, and pressing sequences from league and European fixtures.
            Every moment that defines excellence.
          </p>
        </div>
      </motion.div>

      {/* Premium Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((hl, idx) => (
          <motion.div
            key={hl.id}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{
              duration: 0.8,
              delay: idx * 0.1,
              ease: [0.22, 1, 0.36, 1]
            }}
            className="group"
          >
            <Card
              className="cursor-pointer overflow-hidden h-full relative border-2 border-border/20 hover:border-primary/50 transition-all duration-500"
              onClick={() => setActive(hl)}
            >
              {/* Thumbnail with advanced effects */}
              <div className="relative h-72 w-full overflow-hidden">
                <img
                  src={hl.thumbnail}
                  alt={hl.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Multi-layer gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Static play button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary via-secondary to-accent shadow-glow-primary">
                    <FiPlay className="ml-1 w-7 h-7 text-bg" />
                  </div>
                </div>

                {/* Premium badges */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <motion.div
                    className="px-4 py-2 rounded-full glass-surface border border-primary/30 backdrop-blur-xl"
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : undefined}
                    transition={{ delay: idx * 0.1 + 0.3 }}
                  >
                    <p className="text-xs font-black uppercase tracking-wider text-primary">
                      {hl.season}
                    </p>
                  </motion.div>
                </div>

                {/* Featured badge */}
                {idx === 0 && (
                  <motion.div
                    className="absolute top-4 left-4"
                    initial={{ rotate: -15, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  >
                    <div className="flex items-center gap-2 rounded-full bg-gradient-to-r from-accent via-primary to-secondary px-4 py-2 shadow-glow-accent">
                      <FiStar className="w-4 h-4 text-bg fill-bg" />
                      <span className="text-xs font-black uppercase tracking-wider text-bg">
                        Featured
                      </span>
                    </div>
                  </motion.div>
                )}

                {/* Hover shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                />
              </div>

              {/* Content section */}
              <div className="p-6 space-y-4 relative z-10">
                <div>
                  <h3 className="text-xl font-bold text-text group-hover:text-primary transition-colors mb-2">
                    {hl.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed line-clamp-2">
                    {hl.description}
                  </p>
                </div>

                {/* Watch CTA with animation */}
                <div className="flex items-center gap-2 text-primary text-sm font-semibold">
                  <span>Watch Highlight</span>
                  <FiPlay className="w-4 h-4" />
                </div>
              </div>

              {/* Glow effect on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 blur-2xl" />
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* View More CTA */}
      {limit && highlights.length > limit && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <Button
            as="a"
            href="/highlights"
            variant="subtle"
            className="relative overflow-hidden px-8 py-4 text-base border-2 border-border/30 hover:border-primary/50"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 opacity-0 hover:opacity-100 transition-opacity" />
            <span className="relative z-10 flex items-center gap-3">
              View Full Highlight Archive →
            </span>
          </Button>
        </motion.div>
      )}

      {/* Enhanced Video Modal */}
      <Modal
        isOpen={Boolean(active)}
        onClose={() => setActive(null)}
        title={active?.title}
        className="max-w-6xl"
      >
        {active && (
          <div className="space-y-8">
            {/* Premium Header */}
            <header className="space-y-4">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="px-4 py-2 rounded-full glass-surface border border-primary/30">
                  <p className="text-xs font-black uppercase tracking-wider text-primary">
                    {active.season}
                  </p>
                </div>
                {items.indexOf(active) === 0 && (
                  <div className="px-4 py-2 rounded-full bg-gradient-to-r from-accent via-primary to-secondary">
                    <p className="text-xs font-black uppercase tracking-wider text-bg flex items-center gap-2">
                      <FiStar className="w-3 h-3" />
                      Featured Highlight
                    </p>
                  </div>
                )}
              </div>
              <h3 className="text-3xl font-bold text-text">{active.title}</h3>
              <p className="text-base text-text-muted leading-relaxed">{active.description}</p>
            </header>

            {/* Premium Video Player */}
            <div className="relative aspect-video overflow-hidden rounded-3xl border-2 border-border/30 bg-black shadow-glow-primary">
              <ReactPlayer
                url={active.videoUrl}
                controls
                playing
                width="100%"
                height="100%"
                config={{
                  youtube: {
                    playerVars: {
                      rel: 0,
                      modestbranding: 1,
                      color: 'white',
                      controls: 1
                    }
                  }
                }}
              />
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />
            </div>

            {/* Close button */}
            <div className="flex justify-end">
              <Button
                variant="ghost"
                onClick={() => setActive(null)}
                className="px-6 py-3"
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

export default HighlightsGrid;
