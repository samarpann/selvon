import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const AnimatedSection = ({ 
  children, 
  className = '', 
  delay = 0, 
  stagger = false,
  animationType = 'fadeUp' // fadeUp, slideLeft, slideRight, scaleUp
}) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: '-50px 0px',
  });

  const getVariants = (type) => {
    switch (type) {
      case 'slideLeft':
        return { hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0 } };
      case 'slideRight':
        return { hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0 } };
      case 'scaleUp':
        return { hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } };
      case 'fadeUp':
      default:
        return { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } };
    }
  };

  const baseVariants = getVariants(animationType);

  const variants = {
    hidden: baseVariants.hidden,
    visible: { 
      ...baseVariants.visible,
      transition: { 
        duration: 0.6, 
        ease: "easeOut",
        delay: delay,
        ...(stagger && {
          staggerChildren: 0.2,
          delayChildren: delay,
        })
      } 
    }
  };

  const childVariants = {
    hidden: baseVariants.hidden,
    visible: { 
      ...baseVariants.visible,
      transition: { duration: 0.5, ease: "easeOut" } 
    }
  };

  if (stagger) {
    return (
      <motion.div
        ref={ref}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={variants}
        className={className}
      >
        {React.Children.map(children, (child) => {
          if (!React.isValidElement(child)) return child;
          return (
            <motion.div variants={childVariants}>
              {child}
            </motion.div>
          );
        })}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;
