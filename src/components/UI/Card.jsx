import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

function Card({ className, children, ...props }) {
  return (
    <motion.article
      layout
      className={cn(
        'relative overflow-hidden rounded-2xl border border-border/60 bg-bg-elevated/80 shadow-soft-lg backdrop-blur',
        className
      )}
      {...props}
    >
      {children}
    </motion.article>
  );
}

export default Card;
