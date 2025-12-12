/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--color-bg) / <alpha-value>)',
        'bg-soft': 'rgb(var(--color-bg-soft) / <alpha-value>)',
        'bg-elevated': 'rgb(var(--color-bg-elevated) / <alpha-value>)',
        text: 'rgb(var(--color-text) / <alpha-value>)',
        'text-muted': 'rgb(var(--color-text-muted) / <alpha-value>)',
        primary: 'rgb(var(--color-primary) / <alpha-value>)',
        secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        'accent-light': 'rgb(var(--color-accent-light) / <alpha-value>)',
        'accent-dark': 'rgb(var(--color-accent-dark) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)'
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'glass-gradient': 'linear-gradient(145deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
        'neon-gradient': 'linear-gradient(135deg, rgb(0, 255, 163), rgb(0, 210, 255))',
        'accent-gradient': 'linear-gradient(135deg, rgb(255, 0, 128), rgb(0, 255, 163))',
      },
      boxShadow: {
        'neon-green': '0 0 20px rgba(0, 255, 163, 0.3)',
        'neon-blue': '0 0 20px rgba(0, 210, 255, 0.3)',
        'neon-accent': '0 0 20px rgba(255, 0, 128, 0.3)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-lg': '0 24px 80px rgba(0, 0, 0, 0.5)',
        'glow-sm': '0 0 10px rgba(0, 255, 163, 0.2), 0 0 20px rgba(0, 255, 163, 0.1)',
        'glow-md': '0 0 20px rgba(0, 255, 163, 0.4), 0 0 40px rgba(0, 255, 163, 0.2)',
        'glow-lg': '0 0 30px rgba(0, 255, 163, 0.5), 0 0 60px rgba(0, 255, 163, 0.3)',
        'glow-xl': '0 0 40px rgba(0, 255, 163, 0.6), 0 0 80px rgba(0, 255, 163, 0.4)',
        'inner-glow': 'inset 0 0 20px rgba(0, 255, 163, 0.2)',
      },
      dropShadow: {
        'neon': '0 0 10px rgba(0, 255, 163, 0.5)',
        'neon-lg': '0 0 20px rgba(0, 255, 163, 0.7)',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        // Marquee & Scroll
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        marqueeVertical: {
          '0%': { transform: 'translateY(0%)' },
          '100%': { transform: 'translateY(-50%)' }
        },

        // Float & Hover
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        hover: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-5px)' }
        },

        // Pulse Variants
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' }
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' }
        },
        'pulse-glow': {
          '0%, 100%': {
            opacity: '1',
            boxShadow: '0 0 20px rgba(0, 255, 163, 0.4)'
          },
          '50%': {
            opacity: '0.8',
            boxShadow: '0 0 40px rgba(0, 255, 163, 0.8)'
          }
        },

        // Slide In Animations
        slideInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(30px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          }
        },
        slideInDown: {
          '0%': {
            opacity: '0',
            transform: 'translateY(-30px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          }
        },
        slideInLeft: {
          '0%': {
            opacity: '0',
            transform: 'translateX(-30px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateX(0)'
          }
        },
        slideInRight: {
          '0%': {
            opacity: '0',
            transform: 'translateX(30px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateX(0)'
          }
        },

        // Scale & Rotate
        scaleIn: {
          '0%': {
            opacity: '0',
            transform: 'scale(0.9)'
          },
          '100%': {
            opacity: '1',
            transform: 'scale(1)'
          }
        },
        scaleUp: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.05)' }
        },
        rotateIn: {
          '0%': {
            opacity: '0',
            transform: 'rotate(-10deg) scale(0.9)'
          },
          '100%': {
            opacity: '1',
            transform: 'rotate(0) scale(1)'
          }
        },

        // Fade Animations  
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        fadeInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          }
        },

        // Shimmer & Shine
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        },
        shine: {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' }
        },

        // Gradient Animations
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        'gradient-y': {
          '0%, 100%': { backgroundPosition: '50% 0%' },
          '50%': { backgroundPosition: '50% 100%' }
        },
        'gradient-xy': {
          '0%, 100%': { backgroundPosition: '0% 0%' },
          '25%': { backgroundPosition: '100% 0%' },
          '50%': { backgroundPosition: '100% 100%' },
          '75%': { backgroundPosition: '0% 100%' }
        },

        // Bounce & Spin
        'bounce-slow': {
          '0%, 100%': {
            transform: 'translateY(0)',
            animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)'
          },
          '50%': {
            transform: 'translateY(-15%)',
            animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)'
          }
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' }
        },

        // Reveal Animation
        reveal: {
          '0%': {
            opacity: '0',
            clipPath: 'inset(0 100% 0 0)'
          },
          '100%': {
            opacity: '1',
            clipPath: 'inset(0 0 0 0)'
          }
        },

        // Draw Line
        drawLine: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' }
        },

        // Wiggle
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' }
        }
      },
      animation: {
        // Marquee
        'marquee': 'marquee 24s linear infinite',
        'marquee-fast': 'marquee 16s linear infinite',
        'marquee-slow': 'marquee 32s linear infinite',
        'marquee-vertical': 'marqueeVertical 24s linear infinite',

        // Float
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 8s ease-in-out infinite',
        'hover': 'hover 3s ease-in-out infinite',

        // Pulse
        'pulse': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-slow': 'pulse-slow 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',

        // Slide In
        'slide-in-up': 'slideInUp 0.6s ease-out',
        'slide-in-down': 'slideInDown 0.6s ease-out',
        'slide-in-left': 'slideInLeft 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.6s ease-out',

        // Scale & Rotate
        'scale-in': 'scaleIn 0.5s ease-out',
        'scale-up': 'scaleUp 0.3s ease-out forwards',
        'rotate-in': 'rotateIn 0.6s ease-out',

        // Fade
        'fade-in': 'fadeIn 0.5s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',

        // Shimmer & Shine
        'shimmer': 'shimmer 3s infinite',
        'shine': 'shine 3s linear infinite',

        // Gradient
        'gradient-x': 'gradient-x 4s ease infinite',
        'gradient-y': 'gradient-y 4s ease infinite',
        'gradient-xy': 'gradient-xy 8s ease infinite',

        // Bounce & Spin
        'bounce-slow': 'bounce-slow 3s infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
        'spin-medium': 'spin-slow 10s linear infinite',

        // Reveal
        'reveal': 'reveal 0.8s ease-out',

        // Draw
        'draw-line': 'drawLine 2s ease-out forwards',

        // Wiggle
        'wiggle': 'wiggle 1s ease-in-out infinite'
      },
      transitionDuration: {
        '2000': '2000ms',
        '3000': '3000ms',
      },
      transitionTimingFunction: {
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '100': '25rem',
        '112': '28rem',
        '128': '32rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      }
    }
  },
  plugins: []
};
