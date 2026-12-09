import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delayMs = 0,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') {
      return true;
    }
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
    if (!('IntersectionObserver' in window)) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (isVisible) {
      return;
    }

    const node = ref.current;
    if (!node) {
      return;
    }

    const checkProximity = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 140) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (checkProximity()) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 140) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        rootMargin: '0px 0px 140px 0px',
        threshold: 0,
      }
    );

    observer.observe(node);

    const handleScrollOrHash = () => {
      if (checkProximity()) {
        observer.disconnect();
        window.removeEventListener('scroll', handleScrollOrHash);
        window.removeEventListener('hashchange', handleScrollOrHash);
      }
    };

    window.addEventListener('scroll', handleScrollOrHash, { passive: true });
    window.addEventListener('hashchange', handleScrollOrHash);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollOrHash);
      window.removeEventListener('hashchange', handleScrollOrHash);
    };
  }, [isVisible]);

  return (
    <div
      ref={ref}
      data-visible={isVisible ? 'true' : 'false'}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-block ${className}`.trim()}
    >
      {children}
    </div>
  );
};
