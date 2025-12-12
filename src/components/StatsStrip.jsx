import React from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiTarget, FiZap, FiActivity } from 'react-icons/fi';
import useInViewAnimate from '../hooks/useInViewAnimate';
import useCountUp from '../hooks/useCountUp';
import { clamp, formatNumber } from '../utils/helpers';

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const statIcons = {
  appearances: FiActivity,
  goals: FiTarget,
  assists: FiZap,
  chancesCreated: FiTrendingUp
};

function RadialStat({ label, value, max, suffix, inView, icon: Icon }) {
  const count = useCountUp(value || 0, { duration: 1.5, shouldStart: inView });
  const pct = clamp((value / max) * 100 || 0, 0, 100);
  const circleLength = 2 * Math.PI * 42;
  const offset = circleLength - (circleLength * pct) / 100;

  return (
    <motion.li
      variants={item}
      className="group relative flex items-center gap-4 rounded-2xl glass-card p-4 hover-lift overflow-hidden"
      whileHover={{ scale: 1.03 }}
    >
      {/* Background glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />

      {/* Radial progress */}
      <div className="relative">
        <svg className="h-20 w-20 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="42"
            className="stroke-border/20"
            strokeWidth="6"
            fill="none"
          />
          {/* Progress circle */}
          <motion.circle
            cx="50"
            cy="50"
            r="42"
            strokeWidth="6"
            fill="none"
            className="stroke-primary"
            strokeDasharray={circleLength}
            strokeDashoffset={circleLength}
            animate={inView ? { strokeDashoffset: offset } : undefined}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }}
            strokeLinecap="round"
            style={{
              filter: 'drop-shadow(0 0 8px rgba(0, 255, 163, 0.5))'
            }}
          />
        </svg>

        {/* Icon in center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon className="w-7 h-7 text-primary" />
        </div>

        {/* Percentage badge */}
        <div className="absolute -top-1 -right-1 rounded-full bg-primary px-2 py-0.5 shadow-glow-sm">
          <span className="text-xs font-bold text-bg">
            {Math.round(pct)}%
          </span>
        </div>
      </div>

      {/* Stats text */}
      <div className="relative flex flex-col justify-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
          {label}
        </span>
        <span className="text-2xl font-bold text-text group-hover:text-primary transition-colors">
          {formatNumber(count)}
          {suffix}
        </span>
      </div>

      {/* Hover glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity -z-10" />
    </motion.li>
  );
}

function StatsStrip({ stats }) {
  const { ref, inView } = useInViewAnimate({ rootMargin: '0px 0px -15% 0px' });

  if (!stats) return null;

  const displayStats = [
    { label: 'Appearances', value: stats.appearances, max: 300, icon: statIcons.appearances },
    { label: 'Goals', value: stats.goals, max: 120, icon: statIcons.goals },
    { label: 'Assists', value: stats.assists, max: 130, icon: statIcons.assists },
    { label: 'Chances', value: stats.chancesCreated, max: 400, icon: statIcons.chancesCreated }
  ];

  return (
    <section
      ref={ref}
      className="relative border-t border-border/20 bg-gradient-to-r from-bg via-bg-soft to-bg"
      aria-label="Key performance statistics"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-20 dot-pattern" />

      <div className="relative app-container py-6 sm:py-8">
        <motion.ul
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {displayStats.map((stat) => (
            <RadialStat
              key={stat.label}
              label={stat.label}
              value={stat.value}
              max={stat.max}
              inView={inView}
              icon={stat.icon}
            />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

export default StatsStrip;
