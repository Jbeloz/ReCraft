import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const IMAGES_COL = {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  minWidth: 0,
};
const HERO_WRAP = {
  position: 'relative',
  width: '100%',
  height: '520px',
  borderRadius: '20px',
  overflow: 'hidden',
  boxShadow: '0 4px 24px rgba(0,0,0,0.09)',
  background: 'var(--app-surface)',
};
const HERO_IMG = { width: '100%', height: '100%', objectFit: 'cover', display: 'block' };
const HERO_OVERLAY = {
  position: 'absolute', inset: 0,
  background: 'linear-gradient(to top, rgba(0,0,0,0.64), rgba(0,0,0,0.15) 45%, transparent)',
  pointerEvents: 'none',
};
const SLIDE_TAG = {
  position: 'absolute', top: '16px', left: '16px',
  background: 'rgba(255,255,255,0.16)', color: '#fff',
  border: '1px solid rgba(255,255,255,0.25)', backdropFilter: 'blur(8px)',
  padding: '0.35rem 0.85rem', borderRadius: '999px', fontSize: '0.68rem', fontWeight: 800,
  letterSpacing: '0.08em', textTransform: 'uppercase', zIndex: 2,
};
const STORY_COPY = {
  position: 'absolute', left: '20px', right: '20px', bottom: '18px', zIndex: 2,
  display: 'flex', flexDirection: 'column', gap: '0.35rem', color: '#fff',
};
const STORY_TITLE = { fontSize: '1.55rem', fontWeight: 900, lineHeight: 1.1, margin: 0 };
const STORY_NOTE = { fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.9, margin: 0, maxWidth: '560px' };
const CTRL_BASE = {
  position: 'absolute', top: '50%', transform: 'translateY(-50%)', zIndex: 3,
  width: '42px', height: '42px', borderRadius: '50%', border: 'none',
  background: 'rgba(255,255,255,0.88)', color: 'var(--app-text)', cursor: 'pointer',
  fontSize: '1.1rem', fontWeight: 800,
};
const THUMBS = { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.85rem' };
const THUMB = {
  position: 'relative', height: '96px', borderRadius: '14px', overflow: 'hidden',
  border: '2px solid transparent', padding: 0, cursor: 'pointer', background: 'var(--app-surface)',
};
const THUMB_IMG = { width: '100%', height: '100%', objectFit: 'cover', display: 'block' };
const THUMB_SHADE = { position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' };
const THUMB_LABEL = {
  position: 'absolute', left: '10px', right: '10px', bottom: '8px', color: '#fff',
  fontSize: '0.7rem', fontWeight: 700, textAlign: 'left',
};

export default function GalleryStoryCarousel({ post }) {
  const slides = useMemo(() => {
    if (post.galleryImages?.length) return post.galleryImages;
    return [
      { src: post.beforeImg, title: 'Materials gathered', note: 'The raw materials before the build started.' },
      { src: post.afterImg, title: 'Finished build', note: post.caption },
    ];
  }, [post]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);

  function goTo(index) {
    const nextIndex = (index + slides.length) % slides.length;
    setActiveIndex(nextIndex);
  }

  function handleTouchStart(event) {
    setTouchStartX(event.touches[0].clientX);
  }

  function handleTouchEnd(event) {
    if (touchStartX == null) return;
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 40) {
      goTo(activeIndex + (delta < 0 ? 1 : -1));
    }
    setTouchStartX(null);
  }

  const activeSlide = slides[activeIndex];

  return (
    <div style={IMAGES_COL}>
      <div style={HERO_WRAP} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <AnimatePresence mode="wait">
          <motion.img
            key={activeSlide.src}
            src={activeSlide.src}
            alt={activeSlide.title}
            style={HERO_IMG}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.28 }}
          />
        </AnimatePresence>
        <div style={HERO_OVERLAY} />
        <span style={SLIDE_TAG}>Build Story {activeIndex + 1}/{slides.length}</span>
        {slides.length > 1 && (
          <>
            <button style={{ ...CTRL_BASE, left: '14px' }} onClick={() => goTo(activeIndex - 1)} aria-label="Previous image">‹</button>
            <button style={{ ...CTRL_BASE, right: '14px' }} onClick={() => goTo(activeIndex + 1)} aria-label="Next image">›</button>
          </>
        )}
        <div style={STORY_COPY}>
          <h2 style={STORY_TITLE}>{activeSlide.title}</h2>
          <p style={STORY_NOTE}>{activeSlide.note}</p>
        </div>
      </div>

      <div style={THUMBS}>
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            style={{
              ...THUMB,
              borderColor: index === activeIndex ? 'var(--app-primary)' : 'transparent',
              boxShadow: index === activeIndex ? '0 0 0 3px rgba(45,106,79,0.12)' : '0 2px 8px rgba(0,0,0,0.06)',
            }}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show story image ${index + 1}`}
          >
            <img src={slide.src} alt={slide.title} style={THUMB_IMG} />
            <div style={THUMB_SHADE} />
            <span style={THUMB_LABEL}>{slide.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}