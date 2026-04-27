import React from 'react';
import { Link } from 'react-router-dom';
import GalleryCard from '../../../components/common/GalleryCard';

const SECTION = { padding: '2rem 8vw' };
const SEC_TTL = { fontSize: '1.1rem', fontWeight: 800, color: 'var(--app-text)', margin: '0 0 1.2rem' };
const CARDS_GRID = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' };
const SEE_ALL = { display: 'inline-block', marginTop: '1rem', fontSize: '0.82rem', fontWeight: 600, color: '#2d6a4f', textDecoration: 'none' };

export default function ProfileBuilds({ posts }) {
  return (
    <section style={SECTION}>
      <h2 style={SEC_TTL}>My Builds</h2>
      <div style={CARDS_GRID}>
        {posts.slice(0, 3).map(post => <GalleryCard key={post.id} post={post} />)}
      </div>
      <Link to="/gallery" style={SEE_ALL}>See all in Community Gallery →</Link>
    </section>
  );
}