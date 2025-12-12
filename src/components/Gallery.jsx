import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiChevronLeft, FiChevronRight, FiImage, FiZoomIn, FiDownload } from 'react-icons/fi';
import Modal from './UI/Modal';
import useInViewAnimate from '../hooks/useInViewAnimate';

function Gallery({ images }) {
  const [index, setIndex] = useState(null);
  const [imageLoaded, setImageLoaded] = useState({});
  const { ref, inView } = useInViewAnimate();

  const active = index != null ? images[index] : null;

  useEffect(() => {
    if (index == null) return undefined;
    const handler = (e) => {
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % images.length);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + images.length) % images.length);
      if (e.key === 'Escape') setIndex(null);
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [index, images.length]);

  const handleImageLoad = (imgId) => {
    setImageLoaded((prev) => ({ ...prev, [imgId]: true }));
  };

  if (!images || images.length === 0) return null;

  const goToPrevious = () => {
    setIndex((i) => (i - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setIndex((i) => (i + 1) % images.length);
  };

  // Masonry layout heights for visual variety
  const masonryHeights = [
    { height: 'h-64', span: 'md:row-span-1' },
    { height: 'h-80', span: 'md:row-span-2' },
    { height: 'h-72', span: 'md:row-span-1' },
    { height: 'h-96', span: 'md:row-span-2' },
    { height: 'h-60', span: 'md:row-span-1' },
    { height: 'h-88', span: 'md:row-span-2' },
  ];

  return (
    <section
      ref={ref}
      className="relative app-container py-12 sm:py-20"
      aria-labelledby="gallery-heading"
    >
      {/* Premium background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 50, 0],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent" />
      </div>

      {/* Premium Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-10"
      >
        <div className="space-y-4">
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : undefined}
            transition={{ delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-secondary blur-xl opacity-50" />
              <FiImage className="relative w-8 h-8 text-secondary" />
            </div>
            <div className="px-4 py-2 rounded-full glass-surface border border-secondary/30">
              <span className="text-xs font-black uppercase tracking-[0.3em] text-secondary">
                Visual Story
              </span>
            </div>
          </motion.div>
          <h2
            id="gallery-heading"
            className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-none"
          >
            <span className="block text-text">Match</span>
            <span className="block bg-gradient-to-r from-secondary via-primary to-accent bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
              Gallery
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-text-muted leading-relaxed font-light">
            Match intensity, training focus, and the emotions that define a season.
            Captured in stunning detail.
          </p>
        </div>
      </motion.div>

      {/* Uniform Grid */}
      <div
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        aria-label="Match and training photography"
      >
        {images.map((img, i) => {
          return (
            <motion.button
              key={img.id}
              type="button"
              onClick={() => setIndex(i)}
              className="group relative overflow-hidden rounded-3xl h-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg border-2 border-border/20 hover:border-primary/50 transition-all duration-500"
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : undefined}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1]
              }}
              whileHover={{ scale: 1.02, y: -8 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Image container */}
              <div className="relative w-full h-full">
                {/* Skeleton loader */}
                {!imageLoaded[img.id] && (
                  <div className="absolute inset-0 skeleton rounded-3xl" />
                )}

                {/* Image with parallax */}
                <motion.img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className={`w-full h-full object-cover transition-all duration-700 ${imageLoaded[img.id] ? 'opacity-100' : 'opacity-0'
                    }`}
                  onLoad={() => handleImageLoad(img.id)}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />

                {/* Multi-layer overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Hover overlay with icons */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ scale: 0.8 }}
                  whileHover={{ scale: 1 }}
                >
                  <div className="flex items-center gap-4">
                    <motion.div
                      className="flex items-center justify-center w-14 h-14 rounded-full glass-surface border-2 border-primary/50 shadow-glow-primary"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <FiZoomIn className="w-6 h-6 text-primary" />
                    </motion.div>
                  </div>
                </motion.div>

                {/* Gradient border on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl">
                  <div className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-br from-primary/50 via-secondary/30 to-accent/50"
                    style={{
                      mask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                      WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                      maskComposite: 'exclude',
                      WebkitMaskComposite: 'xor'
                    }}
                  />
                </div>

                {/* Shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                />

                {/* Image number badge */}
                <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="px-3 py-1.5 rounded-full glass-surface border border-border/30">
                    <span className="text-xs font-bold text-text">{i + 1}</span>
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Premium Lightbox Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-bg/98 backdrop-blur-2xl"
            onClick={() => setIndex(null)}
          >
            {/* Enhanced close button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8, rotate: -90 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 90 }}
              transition={{ delay: 0.1, type: 'spring' }}
              onClick={() => setIndex(null)}
              className="absolute top-8 right-8 z-10 flex items-center justify-center w-14 h-14 rounded-full glass-surface border-2 border-border/50 text-text hover:text-primary hover:border-primary/50 transition-all shadow-glow-primary"
              aria-label="Close gallery"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiX className="w-7 h-7" />
            </motion.button>

            {/* Enhanced navigation buttons */}
            <motion.button
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ delay: 0.1, type: 'spring' }}
              onClick={(e) => {
                e.stopPropagation();
                goToPrevious();
              }}
              className="absolute left-8 z-10 flex items-center justify-center w-14 h-14 rounded-full glass-surface border-2 border-border/50 text-text hover:text-primary hover:border-primary/50 transition-all shadow-glow-primary"
              aria-label="Previous image"
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiChevronLeft className="w-7 h-7" />
            </motion.button>

            <motion.button
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ delay: 0.1, type: 'spring' }}
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              className="absolute right-8 z-10 flex items-center justify-center w-14 h-14 rounded-full glass-surface border-2 border-border/50 text-text hover:text-primary hover:border-primary/50 transition-all shadow-glow-primary"
              aria-label="Next image"
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiChevronRight className="w-7 h-7" />
            </motion.button>

            {/* Premium image container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              transition={{ delay: 0.05, type: 'spring', stiffness: 100 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-7xl max-h-[90vh] mx-auto px-8"
            >
              <figure className="space-y-6">
                {/* Image with glow */}
                <div className="relative overflow-hidden rounded-3xl border-2 border-border/30 shadow-glow-primary">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={active.id}
                      src={active.src}
                      alt={active.alt}
                      className="max-h-[80vh] w-auto object-contain mx-auto"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                    />
                  </AnimatePresence>
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />
                </div>

                {/* Premium caption */}
                <motion.figcaption
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-center space-y-3"
                >
                  <p className="text-base text-text font-medium">
                    {active.alt}
                  </p>
                  <div className="flex items-center justify-center gap-4 text-sm text-text-muted">
                    <span className="flex items-center gap-2">
                      <FiImage className="w-4 h-4" />
                      Image {index + 1} of {images.length}
                    </span>
                    <span>•</span>
                    <span>Use ← / → keys or swipe to navigate</span>
                  </div>
                </motion.figcaption>
              </figure>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Gallery;
