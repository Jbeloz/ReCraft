import { BLUEPRINTS, FEATURED_BLUEPRINTS, RECENT_POSTS } from "./mockData";

function delay(data, ms = 220) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), ms);
  });
}

export function fetchFeaturedBlueprints() {
  return delay(FEATURED_BLUEPRINTS);
}

export function fetchRecentPosts() {
  return delay(RECENT_POSTS);
}

export function fetchAllBlueprints() {
  return delay(BLUEPRINTS);
}

export function fetchBlueprintById(id) {
  const numericId = Number(id);
  const blueprint = BLUEPRINTS.find((item) => item.id === numericId) || null;
  return delay(blueprint);
}
