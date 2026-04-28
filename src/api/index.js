import { BLUEPRINTS, FEATURED_BLUEPRINTS, GALLERY_POSTS, RECENT_POSTS } from "./mockData";
import { hasSupabaseConfig, supabase } from "./supabaseClient";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

function normalizeBlueprint(row) {
  return {
    id: Number(row.id),
    title: row.title,
    materials: row.materials || "",
    description: row.description || "",
    image: row.image || "",
    headerBg: row.header_bg || row.headerBg || "#d8eee3",
    category: row.category || "Home Decor",
    difficulty: row.difficulty || "Easy",
    time: row.time || "1 hr",
    builds: Number(row.builds || 0),
    materialItems: row.material_items || row.materialItems || [],
    steps: row.steps || [],
    tips: row.tips || []
  };
}

function normalizeGalleryPost(row) {
  return {
    id: Number(row.id),
    user: row.user_name || row.user || "Maker",
    avatar: row.avatar || (row.user_name || row.user || "MK").slice(0, 2).toUpperCase(),
    avatarBg: row.avatar_bg || row.avatarBg || "#d8f3dc",
    blueprint: row.blueprint_title || row.blueprint || "Blueprint",
    category: row.category || "Home Decor",
    afterImg: row.after_image || row.afterImg || row.image || "",
    caption: row.caption || "",
    likes: Number(row.likes || 0),
    ecoPoints: Number(row.eco_points || row.ecoPoints || 0),
    verified: Boolean(row.verified),
    note: row.note || "",
    galleryImages: row.gallery_images || row.galleryImages || []
  };
}

async function fetchFromBackend(path) {
  if (!API_BASE_URL) {
    throw new Error("Backend URL not configured");
  }

  const response = await fetch(`${API_BASE_URL}${path}`);
  if (!response.ok) {
    throw new Error(`Backend request failed for ${path}`);
  }

  return response.json();
}

function delay(data, ms = 220) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), ms);
  });
}

export function fetchFeaturedBlueprints() {
  return (async () => {
    try {
      const backendData = await fetchFromBackend("/api/v1/featured-blueprints");
      return backendData;
    } catch {
      try {
        if (hasSupabaseConfig && supabase) {
          const { data, error } = await supabase
            .from("blueprints")
            .select("*")
            .order("id", { ascending: true })
            .limit(3);

          if (!error && data) {
            return data.map(normalizeBlueprint);
          }
        }
      } catch {
        // ignore and fall back
      }

      return delay(FEATURED_BLUEPRINTS);
    }
  })();
}

export function fetchRecentPosts() {
  return (async () => {
    try {
      const backendData = await fetchFromBackend("/api/v1/recent-posts");
      return backendData;
    } catch {
      try {
        if (hasSupabaseConfig && supabase) {
          const { data, error } = await supabase
            .from("gallery_posts")
            .select("id,user_name,blueprint_title,after_image,likes")
            .order("id", { ascending: true })
            .limit(4);

          if (!error && data) {
            return data.map((item) => ({
              id: Number(item.id),
              author: item.user_name,
              project: item.blueprint_title,
              afterImg: item.after_image || "",
              likes: Number(item.likes || 0)
            }));
          }
        }
      } catch {
        // ignore and fall back
      }

      return delay(RECENT_POSTS);
    }
  })();
}

export function fetchAllBlueprints() {
  return (async () => {
    try {
      const backendData = await fetchFromBackend("/api/v1/blueprints");
      return backendData;
    } catch {
      try {
        if (hasSupabaseConfig && supabase) {
          const { data, error } = await supabase
            .from("blueprints")
            .select("*")
            .order("id", { ascending: true });

          if (!error && data) {
            return data.map(normalizeBlueprint);
          }
        }
      } catch {
        // ignore and fall back
      }

      return delay(BLUEPRINTS);
    }
  })();
}

export function fetchBlueprintById(id) {
  return (async () => {
    const numericId = Number(id);

    try {
      const backendData = await fetchFromBackend(`/api/v1/blueprints/${numericId}`);
      return backendData;
    } catch {
      try {
        if (hasSupabaseConfig && supabase) {
          const { data, error } = await supabase
            .from("blueprints")
            .select("*")
            .eq("id", numericId)
            .single();

          if (!error && data) {
            return normalizeBlueprint(data);
          }
        }
      } catch {
        // ignore and fall back
      }

      const blueprint = BLUEPRINTS.find((item) => item.id === numericId) || null;
      return delay(blueprint);
    }
  })();
}

export function fetchGalleryPosts() {
  return (async () => {
    try {
      const backendData = await fetchFromBackend("/api/v1/gallery-posts");
      return backendData;
    } catch {
      try {
        if (hasSupabaseConfig && supabase) {
          const { data, error } = await supabase
            .from("gallery_posts")
            .select("*")
            .order("id", { ascending: true });

          if (!error && data) {
            return data.map(normalizeGalleryPost);
          }
        }
      } catch {
        // ignore and fall back
      }

      return delay(GALLERY_POSTS);
    }
  })();
}

export function fetchGalleryPostById(id) {
  return (async () => {
    const numericId = Number(id);

    try {
      const backendData = await fetchFromBackend(`/api/v1/gallery-posts/${numericId}`);
      return backendData;
    } catch {
      try {
        if (hasSupabaseConfig && supabase) {
          const { data, error } = await supabase
            .from("gallery_posts")
            .select("*")
            .eq("id", numericId)
            .single();

          if (!error && data) {
            return normalizeGalleryPost(data);
          }
        }
      } catch {
        // ignore and fall back
      }

      const post = GALLERY_POSTS.find((item) => item.id === numericId) || null;
      return delay(post);
    }
  })();
}

export async function submitGalleryPost(postData) {
  if (!hasSupabaseConfig || !supabase) {
    throw new Error("Supabase is not configured");
  }

  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  if (sessionError || !sessionData?.session) {
    throw new Error("User is not authenticated");
  }

  const user = sessionData.session.user;
  const { before_image, after_image, blueprint_title, caption } = postData;

  const { data, error } = await supabase
    .from("gallery_posts")
    .insert({
      user_id: user.id,
      user_name: user.user_metadata?.full_name || user.email,
      blueprint_title: blueprint_title || "",
      before_image: before_image || "",
      after_image: after_image || "",
      caption: caption || "",
      likes: 0,
      eco_points: 0,
      verified: false,
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return normalizeGalleryPost(data);
}
