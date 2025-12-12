import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

const styles = {
  primary:
    'bg-accent text-bg hover:bg-accent-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
  ghost:
    'bg-transparent border border-border text-text hover:bg-bg-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
  subtle:
    'bg-bg-soft text-text-muted hover:text-text hover:bg-bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg'
};

function Button({ as = 'button', variant = 'primary', className, children, ...props }) {
  const motionComponents = {
    button: motion.button,
    a: motion.a,
    div: motion.div,
    span: motion.span
  };
  const Comp = motionComponents[as] || motion.button;
  
  return (
    <Comp
      whileTap={{ scale: 0.96 }}
      whileHover={{ y: -1 }}
      className={cn(
        'inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-medium transition-colors',
        styles[variant],
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}

export default Button;
