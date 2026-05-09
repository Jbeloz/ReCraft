import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import PageShell from '../../components/layout/PageShell';
import { fetchGalleryPostById, fetchGalleryPosts } from '../../api';
import GalleryPostBreadcrumb from './components/GalleryPostBreadcrumb';
import GalleryStoryCarousel from './components/GalleryStoryCarousel';
import GalleryPostAside from './components/GalleryPostAside';
import GalleryPostMore from './components/GalleryPostMore';

const LAYOUT = {
  display: 'flex', alignItems: 'flex-start', gap: '2.5rem',
  padding: '2.5rem 8vw', maxWidth: '1200px', margin: '0 auto',
};

function GalleryPost() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [allPosts, setAllPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect fires after mount; fetches the single post by URL param id
  useEffect(() => {
    fetchGalleryPostById(id).then(data => {
      setPost(data);
      setLoading(false);
    });
    fetchGalleryPosts().then(data => setAllPosts(data));
  }, [id]);

  if (loading) {
    return <PageShell><p style={{ padding: '2rem 8vw', color: '#6b7280' }}>Loading post…</p></PageShell>;
  }
  if (!post) {
    return <PageShell><p style={{ padding: '2rem 8vw', color: '#6b7280' }}>Post not found.</p></PageShell>;
  }

  return (
    <PageShell>

      <GalleryPostBreadcrumb title={post.blueprint} />

      <div style={LAYOUT}>
        <GalleryStoryCarousel post={post} />
        <GalleryPostAside post={post} />
      </div>

      <GalleryPostMore currentPostId={post.id} allPosts={allPosts} />

    </PageShell>
  );
}

export default GalleryPost;
