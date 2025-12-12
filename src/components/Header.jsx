import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiAward } from 'react-icons/fi';
import ThemeSwitcher from './ThemeSwitcher';
import { cn } from '../utils/helpers';

const navItems = [
  { label: 'Profile', to: '/' },
  { label: 'Highlights', to: '/highlights' },
  { label: 'Contact', to: '/contact' }
];

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-4 z-50 pointer-events-none">
      <div className="app-container">
        <motion.div
          layout
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            'pointer-events-auto relative overflow-hidden rounded-full transition-all duration-500 border',
            scrolled
              ? 'bg-bg-elevated/90 backdrop-blur-2xl shadow-lg border-primary/30'
              : 'bg-bg-elevated/50 backdrop-blur-md shadow-sm border-white/10'
          )}
        >
          {/* Enhanced animated gradient overlay */}
          <motion.div
            className="absolute inset-0 opacity-40"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(var(--color-primary), 0.2), rgba(var(--color-secondary), 0.2), transparent)',
            }}
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'linear'
            }}
          />

          <div className="relative flex items-center justify-between px-6 py-3.5">
            {/* Enhanced Logo / Player Identity */}
            <motion.div
              className="flex items-center space-x-4 cursor-pointer group"
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="relative">
                <motion.div
                  className="absolute inset-0 rounded-2xl blur-2xl opacity-60"
                  style={{ background: 'linear-gradient(135deg, rgb(var(--color-primary)), rgb(var(--color-secondary)), rgb(var(--color-accent)))' }}
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.4, 0.8, 0.4],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                  className="relative flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-black text-bg shadow-glow-primary border-2 border-primary/30"
                  style={{
                    background: 'linear-gradient(135deg, rgb(var(--color-primary)), rgb(var(--color-secondary)))',
                  }}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  10
                </motion.div>
              </div>
              <div className="leading-tight">
                <motion.p
                  className="text-sm font-black tracking-wider uppercase text-text group-hover:text-primary transition-colors"
                  whileHover={{ x: 2 }}
                >
                  Alejandro Silva
                </motion.p>
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <FiAward className="w-3.5 h-3.5 text-primary" />
                  </motion.div>
                  <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">
                    Elite Midfielder
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
              {navItems.map((item, index) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'relative text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 group',
                      isActive ? 'text-primary' : 'text-text-muted hover:text-text'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative z-10"
                      >
                        {item.label}
                      </motion.span>
                      {isActive && (
                        <motion.div
                          layoutId="navbar-indicator"
                          className="absolute -bottom-1 left-0 right-0 h-1 rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
                          style={{ boxShadow: '0 0 15px rgba(var(--color-primary), 0.8), 0 0 30px rgba(var(--color-secondary), 0.4)' }}
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      {!isActive && (
                        <motion.span
                          className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-primary to-secondary"
                          initial={{ scaleX: 0 }}
                          whileHover={{ scaleX: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
              <ThemeSwitcher />
            </nav>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-3 md:hidden">
              <ThemeSwitcher size="sm" />
              <motion.button
                type="button"
                onClick={() => setOpen((v) => !v)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-text overflow-hidden"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
                aria-label={open ? 'Close navigation' : 'Open navigation'}
                aria-expanded={open}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 opacity-0 hover:opacity-100 transition-opacity" />
                <AnimatePresence mode="wait">
                  {open ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FiX className="relative z-10" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FiMenu className="relative z-10" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 md:hidden pointer-events-auto"
            aria-label="Mobile navigation"
          >
            <div className="app-container">
              <div
                className="relative overflow-hidden rounded-3xl p-6"
                style={{
                  background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.95) 0%, rgba(10, 15, 30, 0.98) 100%)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
                }}
              >
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl" />

                <div className="relative flex flex-col space-y-2">
                  {navItems.map((item, index) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'relative rounded-2xl px-5 py-3.5 text-sm font-bold uppercase tracking-wider transition-all overflow-hidden group',
                          isActive
                            ? 'text-bg-soft'
                            : 'text-text-muted hover:text-text'
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <motion.div
                              layoutId="mobile-nav-bg"
                              className="absolute inset-0 rounded-2xl"
                              style={{
                                background: 'linear-gradient(135deg, rgb(var(--color-primary)), rgb(var(--color-secondary)))',
                              }}
                              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            />
                          )}
                          {!isActive && (
                            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                          )}
                          <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="relative z-10"
                          >
                            {item.label}
                          </motion.span>
                        </>
                      )}
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </header>
  );
}

export default Header;
