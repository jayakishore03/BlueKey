import React, { useEffect, useMemo, useRef, useState } from 'react';

type MotionEffect = 'fade' | 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'scale';

interface MotionRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  effect?: MotionEffect;
  durationMs?: number;
  delayMs?: number;
  threshold?: number;
  once?: boolean;
  as?: keyof JSX.IntrinsicElements;
  children: React.ReactNode;
}

function getInitialTransform(effect: MotionEffect): string {
  switch (effect) {
    case 'fade-up':
      return 'translateY(16px)';
    case 'fade-down':
      return 'translateY(-16px)';
    case 'fade-left':
      return 'translateX(16px)';
    case 'fade-right':
      return 'translateX(-16px)';
    case 'scale':
      return 'scale(0.96)';
    case 'fade':
    default:
      return 'none';
  }
}

export const MotionReveal: React.FC<MotionRevealProps> = ({
  effect = 'fade-up',
  durationMs = 600,
  delayMs = 0,
  threshold = 0.2,
  once = true,
  as = 'div',
  style,
  children,
  ...rest
}) => {
  const Component = as as any;
  const elementRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !('matchMedia' in window)) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const node = elementRef.current as Element | null;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setIsVisible(false);
          }
        });
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, once, prefersReducedMotion]);

  const initialTransform = getInitialTransform(effect);

  const mergedStyle: React.CSSProperties = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'none' : initialTransform,
    transitionProperty: 'opacity, transform',
    transitionDuration: `${durationMs}ms`,
    transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
    transitionDelay: `${delayMs}ms`,
    willChange: 'opacity, transform',
    ...style,
  };

  return (
    <Component ref={elementRef as any} style={mergedStyle} {...rest}>
      {children}
    </Component>
  );
};

interface MotionStaggerProps extends Omit<MotionRevealProps, 'children'> {
  children: React.ReactNode[] | React.ReactNode;
  intervalMs?: number;
}

export const MotionStagger: React.FC<MotionStaggerProps> = ({
  children,
  intervalMs = 80,
  effect = 'fade-up',
  durationMs = 600,
  threshold = 0.2,
  once = true,
  as = 'div',
  ...rest
}) => {
  const arrayChildren = React.Children.toArray(children);
  const Component = as as any;
  return (
    <Component {...rest}>
      {arrayChildren.map((child, index) => (
        <MotionReveal
          key={index}
          effect={effect}
          durationMs={durationMs}
          delayMs={index * intervalMs}
          threshold={threshold}
          once={once}
        >
          {child}
        </MotionReveal>
      ))}
    </Component>
  );
};

export const MotionSection: React.FC<React.PropsWithChildren<Pick<MotionRevealProps, 'effect' | 'durationMs' | 'delayMs' | 'threshold' | 'once'>>> = ({
  children,
  effect = 'fade-up',
  durationMs,
  delayMs,
  threshold,
  once,
}) => (
  <MotionReveal as="section" effect={effect} durationMs={durationMs} delayMs={delayMs} threshold={threshold} once={once}>
    {children}
  </MotionReveal>
);


