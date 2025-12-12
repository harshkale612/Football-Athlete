import React from 'react';
import { motion } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';
import { MdSportsSoccer } from 'react-icons/md';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../utils/helpers';

function ThemeSwitcher({ size = 'md' }) {
  const { theme, cycleTheme } = useTheme();
  const label =
    theme === 'dark' ? 'Switch to light theme' : theme === 'light' ? 'Switch to club theme' : 'Switch to dark theme';
  const Icon = theme === 'dark' ? FiSun : theme === 'light' ? MdSportsSoccer : FiMoon;

  return (
    <motion.button
      type="button"
      onClick={cycleTheme}
      whileTap={{ scale: 0.9 }}
      className={cn(
        'inline-flex items-center justify-center rounded-full border border-border bg-bg-soft text-text-muted hover:text-text hover:bg-bg-elevated shadow-soft-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
        size === 'sm' ? 'h-9 w-9' : 'h-9 px-3 space-x-2'
      )}
      aria-label={label}
    >
      <Icon size={size === 'sm' ? 16 : 18} />
      {size !== 'sm' && (
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">
          {theme === 'dark' ? 'Dark' : theme === 'light' ? 'Light' : 'Club'}
        </span>
      )}
    </motion.button>
  );
}

export default ThemeSwitcher;
