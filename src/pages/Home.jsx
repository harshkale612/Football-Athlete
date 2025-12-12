import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import LoadingScreen from '../components/LoadingScreen';
import ParticleBackground from '../components/ParticleBackground';
import ScrollProgress from '../components/ScrollProgress';
import Hero from '../components/Hero';
import StatsStrip from '../components/StatsStrip';
import HighlightsGrid from '../components/HighlightsGrid';
import Gallery from '../components/Gallery';
import Timeline from '../components/Timeline';
import Coaches from '../components/Coaches';
import Achievements from '../components/Achievements';
import { fetchPlayer } from '../utils/api';

function Home() {
  const [player, setPlayer] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    let loadingTimeout;
    const startTime = Date.now();
    const minLoadingTime = 2000; // Minimum loading time to show animation

    fetchPlayer()
      .then((data) => {
        if (mounted) {
          setPlayer(data);
          setError(null);
          // Ensure loading screen shows for minimum duration
          const elapsed = Date.now() - startTime;
          const remainingTime = Math.max(0, minLoadingTime - elapsed);
          loadingTimeout = setTimeout(() => {
            if (mounted) {
              setIsLoading(false);
            }
          }, remainingTime);
        }
      })
      .catch((err) => {
        console.error('Error loading player data:', err);
        if (mounted) {
          setError(err);
          // Still try to use fallback data
          setPlayer(null);
          const elapsed = Date.now() - startTime;
          const remainingTime = Math.max(0, minLoadingTime - elapsed);
          setTimeout(() => {
            if (mounted) {
              setIsLoading(false);
            }
          }, remainingTime);
        }
      });

    return () => {
      mounted = false;
      if (loadingTimeout) {
        clearTimeout(loadingTimeout);
      }
    };
  }, []);

  // Show loading screen
  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} duration={2000} />;
  }

  // Show error state if data failed to load
  if (error && !player) {
    return (
      <main className="flex flex-1 items-center justify-center min-h-screen">
        <div className="app-container flex flex-col items-center gap-4">
          <p className="text-lg text-accent font-semibold">Failed to load player data</p>
          <p className="text-sm text-text-muted">Please refresh the page to try again.</p>
        </div>
      </main>
    );
  }

  // Show loading fallback if player data isn't ready yet
  if (!player) {
    return (
      <main className="flex flex-1 items-center justify-center min-h-screen">
        <div className="app-container flex items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-text-muted">Loading player profile…</p>
        </div>
      </main>
    );
  }

  return (
    <>
      <Helmet>
        <link rel="canonical" href="/" />
      </Helmet>

      {/* Background particle system */}
      <ParticleBackground density={40} speed={0.3} />

      {/* Scroll progress indicator */}
      <ScrollProgress />

      {/* Page sections */}
      <Hero player={player} />
      <StatsStrip stats={player.stats} />
      <HighlightsGrid highlights={player.highlights} limit={3} />
      <Achievements achievements={player.achievements} />
      <Gallery images={player.gallery} />
      <Coaches coaches={player.coaches} />
      <Timeline events={player.careerTimeline} />
    </>
  );
}

export default Home;
