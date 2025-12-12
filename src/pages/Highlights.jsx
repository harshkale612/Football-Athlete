import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import ParticleBackground from '../components/ParticleBackground';
import ScrollProgress from '../components/ScrollProgress';
import HighlightsGrid from '../components/HighlightsGrid';
import { fetchPlayer } from '../utils/api';

function Highlights() {
  const [player, setPlayer] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetchPlayer().then((data) => mounted && setPlayer(data));
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Highlights | Football Portfolio</title>
        <meta
          name="description"
          content="Full highlight archive for Alejandro Silva – key matches and decisive moments."
        />
        <link rel="canonical" href="/highlights" />
      </Helmet>

      {/* Background effects */}
      <ParticleBackground density={30} speed={0.2} />
      <ScrollProgress />

      <main className="pb-16 pt-24 sm:pt-32 min-h-screen">
        {/* Page header */}
        <div className="app-container mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto space-y-4"
          >
            <div className="inline-flex items-center gap-2 glass-pill px-4 py-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                Video Archive
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight gradient-text-animated">
              Full Highlights
            </h1>
            <p className="text-lg text-text-muted">
              Every decisive moment, every match-winning contribution, every unforgettable performance.
            </p>
          </motion.div>
        </div>

        {/* Content */}
        {player ? (
          <HighlightsGrid highlights={player.highlights} />
        ) : (
          <div className="app-container mt-20 flex flex-col items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-primary blur-xl opacity-50" />
              <div className="relative h-16 w-16 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
            <p className="text-sm text-text-muted">Loading highlight archive…</p>
          </div>
        )}
      </main>
    </>
  );
}

export default Highlights;
