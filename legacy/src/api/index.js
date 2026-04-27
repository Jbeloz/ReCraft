import { BLUEPRINTS_DATA, GALLERY_POSTS_DATA, BLUEPRINT_DETAILS } from './mockData';

// All functions return Promises — simulating real async API calls.
// Swap setTimeout for fetch() when a real backend is ready.

export function fetchAllBlueprints() {
  return new Promise(resolve => setTimeout(() => resolve(BLUEPRINTS_DATA), 400));
}

export function fetchBlueprintById(id) {
  return new Promise(resolve => {
    const numId = Number(id);
    const basic  = BLUEPRINTS_DATA.find(b => b.id === numId);
    const detail = BLUEPRINT_DETAILS[numId];
    // Merge card data (img, bg, matTag …) with step data (description, steps, tips …)
    const merged = basic && detail ? { ...basic, ...detail } : null;
    setTimeout(() => resolve(merged), 300);
  });
}

export function fetchGalleryPosts() {
  return new Promise(resolve => setTimeout(() => resolve(GALLERY_POSTS_DATA), 400));
}

export function fetchGalleryPostById(id) {
  return new Promise(resolve => {
    const post = GALLERY_POSTS_DATA.find(p => p.id === Number(id));
    setTimeout(() => resolve(post || null), 300);
  });
}

export function fetchFeaturedBlueprints() {
  return new Promise(resolve => setTimeout(() => resolve(BLUEPRINTS_DATA.slice(0, 3)), 300));
}

export function fetchRecentPosts() {
  return new Promise(resolve => setTimeout(() => resolve(GALLERY_POSTS_DATA.slice(0, 4)), 300));
}
