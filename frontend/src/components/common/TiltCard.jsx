import React from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { springSoft } from '../../lib/motion';

const TiltCard = ({
  children,
  className = '',
  intensity = 7,
  wrapperClassName = '',
  ...rest
}) => {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(py, [0, 1], [intensity, -intensity]), springSoft);
  const rotateY = useSpring(useTransform(px, [0, 1], [-intensity, intensity]), springSoft);

  const handleMove = (event) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  if (reduce) {
    return (
      <div className={`${wrapperClassName} h-full`} {...rest}>
        <div className={className}>{children}</div>
      </div>
    );
  }

  return (
    <div
      className={`group h-full [perspective:1200px] ${wrapperClassName}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...rest}
    >
      <motion.div
        className={`relative h-full will-change-transform ${className}`}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default TiltCard;
