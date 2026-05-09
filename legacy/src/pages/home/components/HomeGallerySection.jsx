import React from 'react';
import SectionHeader from '../../../components/common/SectionHeader';
import FadeContent from '../../../components/reactbits/FadeContent';
import GalleryCard from '../../../components/common/GalleryCard';

const GAL_SEC = { padding: '5rem 8vw', background: 'var(--app-surface)' };
const GAL_GRID = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.2rem' };

export default function HomeGallerySection({ recentPosts }) {
  return (
    <FadeContent duration={0.8} delay={0.05} threshold={0.08}>
      <section style={GAL_SEC}>
        <SectionHeader label="Community Gallery" title="Recent upcycles from the community" subtitle="Real people, real trash turned into real treasure" />
        <div style={GAL_GRID}>
          {recentPosts.slice(0, 4).map(post => <GalleryCard key={post.id} post={post} />)}
        </div>
      </section>
    </FadeContent>
  );
}