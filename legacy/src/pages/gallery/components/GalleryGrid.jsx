import React from 'react';
import GalleryCard from '../../../components/common/GalleryCard';

const GRID_WRAP = { padding: '0 8vw 5rem' };
const GRID = {
  display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
  gap: '1.6rem', maxWidth: '1300px', margin: '0 auto',
};

export default function GalleryGrid({ posts }) {
  return (
    <div style={GRID_WRAP}>
      <div style={GRID}>
        {posts.map(post => <GalleryCard key={post.id} post={post} />)}
      </div>
    </div>
  );
}