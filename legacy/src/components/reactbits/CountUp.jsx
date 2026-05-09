import { useEffect, useRef, useState } from 'react';
import { useMotionValue, useSpring, useInView } from 'motion/react';

function formatNum(num, separator) {
  if (!separator) return String(Math.round(num));
  return String(Math.round(num)).replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

function CountUp({
  to,
  from = 0,
  direction = 'up',
  delay = 0,
  duration = 2,
  startWhen = true,
  separator = '',
  style = {},
  onStart,
  onEnd,
}) {
  const ref = useRef(null);
  const startVal = direction === 'down' ? to : from;
  const endVal   = direction === 'down' ? from : to;

  const motionVal = useMotionValue(startVal);
  const springVal = useSpring(motionVal, { duration: duration * 1000, bounce: 0 });
  const isInView  = useInView(ref, { once: true, margin: '0px' });
  const [display, setDisplay] = useState(formatNum(startVal, separator));
  const started = useRef(false);

  useEffect(() => {
    if (!isInView || !startWhen || started.current) return;
    started.current = true;
    const t = setTimeout(() => {
      if (onStart) onStart();
      motionVal.set(endVal);
    }, delay * 1000);
    return () => clearTimeout(t);
  }, [isInView, startWhen, delay, endVal, motionVal, onStart]);

  useEffect(() => {
    const unsub = springVal.on('change', latest => {
      const rounded = direction === 'down' ? Math.ceil(latest) : Math.floor(latest);
      setDisplay(formatNum(rounded, separator));
      if (Math.abs(latest - endVal) < 0.5 && onEnd) onEnd();
    });
    return unsub;
  }, [springVal, direction, endVal, separator, onEnd]);

  return <span ref={ref} style={style}>{display}</span>;
}

export default CountUp;
