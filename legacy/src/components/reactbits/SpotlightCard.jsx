import { useRef } from 'react';

export default function SpotlightCard({
  children,
  spotlightColor = 'rgba(255,255,255,0.25)',
  style,
  ...props
}) {
  const divRef = useRef(null);
  const overlayRef = useRef(null);

  function handleMouseMove(e) {
    const rect = divRef.current?.getBoundingClientRect();
    if (!rect || !overlayRef.current) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    overlayRef.current.style.background = `radial-gradient(circle 240px at ${x}px ${y}px, ${spotlightColor}, transparent 70%)`;
    overlayRef.current.style.opacity = '1';
  }

  function handleMouseLeave() {
    if (overlayRef.current) overlayRef.current.style.opacity = '0';
  }

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ position: 'relative', overflow: 'hidden', ...style }}
      {...props}
    >
      <div
        ref={overlayRef}
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          opacity: 0,
          transition: 'opacity 0.25s ease',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />
      <div style={{ position: 'relative', zIndex: 3 }}>{children}</div>
    </div>
  );
}
