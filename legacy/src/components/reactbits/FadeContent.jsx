import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

function FadeContent({
  children,
  blur = false,
  duration = 1,
  delay = 0,
  ease = 'power2.out',
  threshold = 0.1,
  initialOpacity = 0,
  style = {},
  disappearAfter = 0,
  disappearDuration = 0.5,
  disappearEase = 'power2.in',
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.set(el, {
      opacity: initialOpacity,
      filter: blur ? 'blur(12px)' : 'blur(0px)',
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          gsap.to(el, {
            opacity: 1,
            filter: 'blur(0px)',
            duration,
            delay,
            ease,
          });
          if (disappearAfter > 0) {
            gsap.to(el, {
              opacity: 0,
              filter: blur ? 'blur(12px)' : 'blur(0px)',
              duration: disappearDuration,
              delay: delay + disappearAfter,
              ease: disappearEase,
            });
          }
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={ref} style={style}>
      {children}
    </div>
  );
}

export default FadeContent;
