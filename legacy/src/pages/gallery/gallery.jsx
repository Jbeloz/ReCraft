import React, { useState, useEffect } from 'react';
import PageShell from '../../components/layout/PageShell';
import { fetchGalleryPosts } from '../../api';
import GalleryHeader from './components/GalleryHeader';
import GalleryStats from './components/GalleryStats';
import GalleryFilters from './components/GalleryFilters';
import GalleryGrid from './components/GalleryGrid';

const FILTERS = ['All', 'Home Decor', 'Gardening', 'Textile', 'Storage', 'Lighting'];

function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [posts, setPosts] = useState([]);

  // useEffect runs after the component mounts — demonstrates async data loading
  useEffect(() => {
    fetchGalleryPosts().then(data => setPosts(data));
  }, []);

  const shown = activeFilter === 'All' ? posts : posts.filter(p => p.category === activeFilter);

  return (
    <PageShell>

      <GalleryHeader />
      <GalleryStats />
      <GalleryFilters
        filters={FILTERS}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />
      <GalleryGrid posts={shown} />

    </PageShell>
  );
}

export default Gallery;
