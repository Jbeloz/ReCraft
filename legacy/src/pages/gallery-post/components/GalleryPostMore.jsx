import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MORE_WRAP = { padding: '0 8vw 5rem', maxWidth: '1200px', margin: '0 auto' };
const MORE_TITLE = { fontSize: '1.2rem', fontWeight: 800, color: 'var(--app-text)', margin: '0 0 1.2rem' };
const MORE_GRID = { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.2rem' };
const MORE_CARD_BASE = { borderRadius: '14px', overflow: 'hidden', background: 'var(--app-surface)', textDecoration: 'none', color: 'inherit', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', display: 'block' };
const MORE_IMGS = { height: '110px', display: 'flex', overflow: 'hidden' };
const MORE_IMG_EL = { flex: 1, objectFit: 'cover', display: 'block' };
const MORE_FADE = { width: '32px', flexShrink: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.15), transparent)', marginLeft: '-16px', marginRight: '-16px', zIndex: 1, pointerEvents: 'none' };
const MORE_INFO = { padding: '0.65rem 0.85rem', display: 'flex', flexDirection: 'column', gap: '0.15rem' };
const MORE_USER = { fontSize: '0.72rem', color: 'var(--app-text-muted)', fontWeight: 500 };
const MORE_NAME = { fontSize: '0.82rem', fontWeight: 700, color: 'var(--app-text)' };

function MoreCard({ post }) {
  const [hovered, setHovered] = useState(false);
  const slides = post.galleryImages?.length ? post.galleryImages : [{ src: post.beforeImg }, { src: post.afterImg }];

  return (
    <Link
      to={`/gallery/${post.id}`}
      style={{
        ...MORE_CARD_BASE,
        ...(hovered ? { transform: 'translateY(-3px)', boxShadow: '0 6px 20px rgba(0,0,0,0.1)' } : {}),
        transition: 'transform 0.15s, box-shadow 0.15s',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={MORE_IMGS}>
        {slides.slice(0, 2).map((slide, index) => (
          <React.Fragment key={`${post.id}-${index}`}>
            <img src={slide.src} alt={post.blueprint} style={MORE_IMG_EL} />
            {index === 0 && slides.length > 1 ? <div style={MORE_FADE} /> : null}
          </React.Fragment>
        ))}
      </div>
      <div style={MORE_INFO}>
        <span style={MORE_USER}>{post.user}</span>
        <span style={MORE_NAME}>{post.blueprint}</span>
      </div>
    </Link>
  );
}

export default function GalleryPostMore({ currentPostId, allPosts }) {
  const morePosts = allPosts.filter(post => post.id !== currentPostId).slice(0, 3);

  return (
    <section style={MORE_WRAP}>
      <h2 style={MORE_TITLE}>More from the Community</h2>
      <div style={MORE_GRID}>
        {morePosts.map(post => <MoreCard key={post.id} post={post} />)}
      </div>
    </section>
  );
}