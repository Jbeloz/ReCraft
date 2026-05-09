import React, { useEffect, useState } from 'react';
import PageShell from '../../components/layout/PageShell';
import { fetchFeaturedBlueprints, fetchRecentPosts } from '../../api';
import HomeHero from './components/HomeHero';
import HomeInputSection from './components/HomeInputSection';
import HomeHowItWorks from './components/HomeHowItWorks';
import HomeFeatured from './components/HomeFeatured';
import HomeGallerySection from './components/HomeGallerySection';
import HomeTestimonials from './components/HomeTestimonials';
import HomeCTA from './components/HomeCTA';
import HomeFooter from './components/HomeFooter';

function Home() {
  const [featuredBlueprints, setFeaturedBlueprints] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    fetchFeaturedBlueprints().then(data => setFeaturedBlueprints(data));
    fetchRecentPosts().then(data => setRecentPosts(data));
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <PageShell>
      <HomeHero isMobile={isMobile} />
      <HomeInputSection />
      <HomeHowItWorks />
      <HomeFeatured featuredBlueprints={featuredBlueprints} />
      <HomeGallerySection recentPosts={recentPosts} />
      <HomeTestimonials />
      <HomeCTA />
      <HomeFooter />
    </PageShell>
  );
}

export default Home;
