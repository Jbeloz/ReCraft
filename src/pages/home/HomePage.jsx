import React, { useEffect, useState } from "react";
import { fetchFeaturedBlueprints, fetchRecentPosts } from "../../api";
import { colors } from "../../assets/palette";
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
    background: colors.background,
    backgroundImage:
      "linear-gradient(90deg, rgba(43, 36, 24, 0.05) 1px, transparent 1px), linear-gradient(180deg, rgba(43, 36, 24, 0.05) 1px, transparent 1px)",
    backgroundSize: "32px 32px",
    minHeight: "100vh",
    fontFamily: fonts.primary,
    overflowX: "hidden",
  },
};

export default HomePage;
