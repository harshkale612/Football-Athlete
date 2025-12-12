import React from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiCalendar, FiTrendingUp, FiAward, FiStar } from 'react-icons/fi';
import useInViewAnimate from '../hooks/useInViewAnimate';

function Timeline({ events }) {
  const { ref, inView } = useInViewAnimate();

  if (!events || events.length === 0) return null;

  const reversedEvents = [...events].reverse();

  return (
    <section
      ref={ref}
      className="relative app-container py-12 sm:py-20"
      aria-labelledby="timeline-heading"
    >
      {/* Premium background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 12, repeat: Infinity }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent" />
      </div>

      {/* Premium Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12 space-y-4"
      >
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : undefined}
          transition={{ delay: 0.2 }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-accent blur-xl opacity-50" />
            <FiTrendingUp className="relative w-8 h-8 text-accent" />
          </div>
          <div className="px-4 py-2 rounded-full glass-surface border border-accent/30">
            <span className="text-xs font-black uppercase tracking-[0.3em] text-accent">
              Career Path
            </span>
          </div>
        </motion.div>
        <h2
          id="timeline-heading"
          className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-none"
        >
          <span className="block text-text">Career</span>
          <span className="block bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
            Timeline
          </span>
        </h2>
        <p className="max-w-2xl text-lg text-text-muted leading-relaxed font-light">
          From youth development to professional football across Europe and Asia.
          A journey of excellence and growth.
        </p>
      </motion.div>

      {/* Premium Timeline */}
      <div className="relative">
        {/* Enhanced connecting line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary via-accent to-primary opacity-30" />

        {/* Animated line reveal with glow */}
        <motion.div
          className="absolute left-8 md:left-1/2 top-0 w-1 bg-gradient-to-b from-primary via-secondary via-accent to-primary"
          initial={{ height: 0 }}
          animate={inView ? { height: '100%' } : undefined}
          transition={{ duration: 2.5, ease: 'easeOut' }}
          style={{
            boxShadow: '0 0 20px rgba(0, 255, 163, 0.6), 0 0 40px rgba(0, 200, 255, 0.4)',
          }}
        />

        {/* Events */}
        <div className="space-y-12">
          {reversedEvents.map((event, index) => {
            const isLeft = index % 2 === 0;
            const isCurrent = index === 0;

            return (
              <motion.div
                key={`${event.club}-${event.from}`}
                initial={{ opacity: 0, x: isLeft ? -80 : 80, y: 50 }}
                animate={inView ? { opacity: 1, x: 0, y: 0 } : undefined}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                  ease: [0.22, 1, 0.36, 1],
                  type: 'spring',
                  stiffness: 100
                }}
                className={`relative ${isLeft
                  ? 'md:grid md:grid-cols-2 md:gap-12'
                  : 'md:grid md:grid-cols-2 md:gap-12'
                  }`}
              >
                {/* Content */}
                <div
                  className={`${isLeft ? 'md:col-start-1 md:text-right' : 'md:col-start-2'
                    } ml-20 md:ml-0`}
                >
                  <motion.div
                    whileHover={{ scale: 1.03, y: -8, rotateY: isLeft ? -2 : 2 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="glass-card p-8 rounded-3xl hover-lift group relative overflow-hidden border-2 border-border/20 hover:border-primary/50 transition-all duration-500"
                  >
                    {/* Animated gradient overlay */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      animate={{
                        backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
                      }}
                      transition={{ duration: 5, repeat: Infinity }}
                    />

                    {/* Shine effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                    />

                    {/* Content */}
                    <div className="relative z-10 space-y-4">
                      {/* Club name with icon */}
                      <div className={`flex items-center gap-3 ${isLeft ? 'md:justify-end' : ''}`}>
                        <motion.div
                          className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent shadow-glow-primary"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                        >
                          <FiAward className="w-6 h-6 text-bg" />
                        </motion.div>
                        <h3 className="text-2xl font-black text-text group-hover:text-primary transition-colors">
                          {event.club}
                        </h3>
                      </div>

                      {/* Period and location */}
                      <div className={`flex flex-wrap gap-4 text-sm ${isLeft ? 'md:justify-end' : ''}`}>
                        <motion.div
                          className="flex items-center gap-2 px-4 py-2 rounded-full glass-surface border border-primary/30"
                          whileHover={{ scale: 1.05 }}
                        >
                          <FiCalendar className="w-4 h-4 text-primary" />
                          <span className="text-text font-semibold">{event.from} - {event.to}</span>
                        </motion.div>
                        <motion.div
                          className="flex items-center gap-2 px-4 py-2 rounded-full glass-surface border border-secondary/30"
                          whileHover={{ scale: 1.05 }}
                        >
                          <FiMapPin className="w-4 h-4 text-secondary" />
                          <span className="text-text font-semibold">{event.location}</span>
                        </motion.div>
                      </div>

                      {/* Summary */}
                      <p className="text-base text-text-muted leading-relaxed">
                        {event.summary}
                      </p>

                      {/* Achievement badge for current item */}
                      {isCurrent && (
                        <motion.div
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-accent via-primary to-secondary mt-4"
                          initial={{ scale: 0 }}
                          animate={inView ? { scale: 1 } : undefined}
                          transition={{ delay: index * 0.2 + 0.5, type: 'spring' }}
                        >
                          <FiStar className="w-4 h-4 text-bg" />
                          <span className="text-xs font-black uppercase tracking-wider text-bg">
                            Current Club
                          </span>
                        </motion.div>
                      )}
                    </div>

                    {/* Enhanced glow effect on hover */}
                    <div className="absolute -inset-2 bg-gradient-to-r from-primary/30 via-secondary/30 to-accent/30 rounded-3xl opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500 -z-10" />
                  </motion.div>
                </div>

                {/* Premium Timeline dot */}
                <div
                  className={`absolute left-8 md:left-1/2 top-8 -translate-x-1/2 z-10 ${isLeft ? '' : 'md:col-start-1'
                    }`}
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={inView ? { scale: 1, rotate: 0 } : undefined}
                    transition={{
                      delay: index * 0.2 + 0.4,
                      type: 'spring',
                      stiffness: 200
                    }}
                    className="relative"
                  >
                    {/* Multiple pulsing rings */}
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute inset-0 rounded-full border-2 border-primary"
                        animate={{
                          scale: [1, 2 + i * 0.5, 1],
                          opacity: [0.8 - i * 0.2, 0, 0.8 - i * 0.2],
                        }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          delay: index * 0.3 + i * 0.3
                        }}
                      />
                    ))}

                    {/* Enhanced dot */}
                    <motion.div
                      className="relative w-6 h-6 rounded-full bg-gradient-to-br from-primary via-secondary to-accent shadow-glow-primary border-4 border-bg"
                      whileHover={{ scale: 1.3 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    />

                    {/* Inner glow */}
                    <motion.div
                      className="absolute inset-0 rounded-full bg-primary blur-md opacity-50"
                      animate={{ opacity: [0.3, 0.7, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Timeline;
