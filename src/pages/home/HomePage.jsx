import React, { useEffect, useState } from "react";
import { fetchFeaturedBlueprints, fetchRecentPosts } from "../../api";
import { fonts } from "../../assets/fonts";
import HeroSection from "./HeroSection";
import InputSection from "./InputSection";
import HowItWorksSection from "./HowItWorksSection";
import FeaturedBlueprintsSection from "./FeaturedBlueprintsSection";
import GalleryPreviewSection from "./GalleryPreviewSection";
import TestimonialsSection from "./TestimonialsSection";
import CTASection from "./CTASection";
import HomePageFooter from "./HomePageFooter";

function HomePage() {
  const [featuredBlueprints, setFeaturedBlueprints] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);

  useEffect(() => {
    let mounted = true;

    Promise.all([fetchFeaturedBlueprints(), fetchRecentPosts()]).then(([blueprints, posts]) => {
      if (!mounted) return;
      setFeaturedBlueprints(blueprints);
      setRecentPosts(posts);
    });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div style={styles.page}>
      <HeroSection />
      <InputSection />
      <HowItWorksSection />
      <FeaturedBlueprintsSection blueprints={featuredBlueprints} />
      <GalleryPreviewSection posts={recentPosts} />
      <TestimonialsSection />
      <CTASection />
      <HomePageFooter />
    </div>
  );
}

const styles = {
  page: {
    background: "#f0f9f4",
    minHeight: "100vh",
    fontFamily: fonts.primary,
  },
};

export default HomePage;
