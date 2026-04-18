import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { animated, useSpring } from 'react-spring';

const PageTransition = ({ children }) => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState('fadeIn');

  useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      setTransitionStage('fadeOut');
    }
  }, [location, displayLocation]);

  const fadeOutAnimation = useSpring({
    from: { opacity: 1, transform: 'translateY(0)' },
    to: { opacity: 0, transform: 'translateY(20px)' },
    onRest: () => {
      setDisplayLocation(location);
      setTransitionStage('fadeIn');
    },
    config: { tension: 220, friction: 20 }
  });

  const fadeInAnimation = useSpring({
    from: { opacity: 0, transform: 'translateY(40px)' },
    to: { opacity: 1, transform: 'translateY(0)' },
    config: { tension: 220, friction: 20 }
  });

  const animation = transitionStage === 'fadeOut' ? fadeOutAnimation : fadeInAnimation;

  return (
    <animated.div style={animation} className="page-transition-wrapper">
      {children}
    </animated.div>
  );
};

export default PageTransition;