import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PageShell from '../../components/layout/PageShell';
import { useAuth } from '../../context/AuthContext';
import { fetchGalleryPosts } from '../../api';
import ProfileEmptyState from './components/ProfileEmptyState';
import ProfileHeader from './components/ProfileHeader';
import ProfileStats from './components/ProfileStats';
import ProfileBadges from './components/ProfileBadges';
import ProfileBuilds from './components/ProfileBuilds';

function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);

  // Fetch community posts to populate the "My Builds" preview section
  useEffect(() => {
    fetchGalleryPosts().then(data => setPosts(data));
  }, []);

  if (!user) {
    return (
      <PageShell>
        <ProfileEmptyState />
      </PageShell>
    );
  }

  function handleLogout() {
    logout();
    navigate('/');
  }

  const level = Math.max(1, Math.floor(user.ecoPoints / 100) + 1);
  const progress = user.ecoPoints % 100;

  return (
    <PageShell>
      <ProfileHeader user={user} level={level} onLogout={handleLogout} />
      <ProfileStats ecoPoints={user.ecoPoints} level={level} progress={progress} postsCount={posts.length} />
      <ProfileBadges />
      <ProfileBuilds posts={posts} />

    </PageShell>
  );
}

export default Profile;
