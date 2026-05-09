import { GALLERY_POSTS, RECENT_POSTS } from "./mockData";
import { hasSupabaseConfig, supabase } from "./supabaseClient";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";
const GALLERY_BUCKET = "gallery-images";
const SEED_BLUEPRINT_URL = "/data/blueprints.seed.json";

function asArray(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function generatePlaceholderSteps(blueprint) {
  const title = blueprint.title || "this project";
  const materials = (blueprint.materials || blueprint.material_items || []).slice(0, 3).join(", ") || "your recycled materials";
  const tools = (blueprint.tools || []).slice(0, 2).join(", ") || "basic hand tools";
  const difficulty = blueprint.difficulty || "Easy";
  const safety = (blueprint.safetyNotes || blueprint.safety_notes || blueprint.tips || []).slice(0, 2).join(" ") || "work in a well-ventilated area and wear protective gear when needed";

  return [
    {
      title: "Prepare your workspace",
      description: `Clear a flat, stable surface and gather your materials: ${materials}. Collect your tools: ${tools}. This is a ${difficulty.toLowerCase()}-difficulty ReCraft build, so take your time and enjoy the process. Lay everything out so you can see what you have before you start.`,
    },
    {
      title: "Plan your build",
      description: `Review the ReCraft summary for "${title}" to understand the end goal. Sort your ${materials} by size and condition. Measure key dimensions and mark cut lines or assembly points before making permanent changes. Dry-fit pieces together to check alignment.`,
    },
    {
      title: "Build the core structure",
      description: `Follow the ReCraft guide to assemble the main body of your ${title}. Work step by step, joining your ${materials} using the technique suggested by your material type. Reinforce joints as needed and let adhesives fully set before moving to the next stage.`,
    },
    {
      title: "Finish and refine",
      description: `Inspect your ${title} for rough edges, loose connections, or uneven surfaces. Sand, trim, or reinforce any areas that need attention. Add any finishing touches such as paint, sealant, or decorative elements that match the ReCraft style. Clean off any dust or residue from the build process.`,
    },
    {
      title: "Safety check and enjoy",
      description: `Before using your ${title}, verify all parts are secure and stable. Ensure there are no sharp edges or hazardous spots. ${safety}. Once everything checks out, put your build to use or display it proudly. You've given new life to materials that might have been discarded.`,
    },
  ];
}

function normalizeBlueprint(row) {
  const materials = asArray(row.materials || row.material_items || row.materialItems);
  const tools = asArray(row.tools);
  const tags = asArray(row.tags);
  const safetyNotes = asArray(row.safety_notes || row.safetyNotes || row.tips);
  const estimatedTimeMinutes = Number(
    row.estimated_time_minutes || row.estimatedTimeMinutes || parseInt(row.time, 10) || 60
  );
  const sourceName = row.source_name || row.sourceName || "ReCraft";
  const sourceUrl = row.source_url || row.sourceUrl || "";
  const sourceLicense = row.source_license || row.sourceLicense || "";
  const thumbnailUrl = row.thumbnail_url || row.thumbnailUrl || row.image || "";
  const instructionsMode = row.instructions_mode || row.instructionsMode || "external_link";
  const isNative = instructionsMode === "native";

  const blueprintStub = {
    title: row.title,
    difficulty: row.difficulty,
    materials,
    tools,
    safetyNotes: safetyNotes,
  };

  return {
    id: Number(row.id),
    title: row.title,
    category: row.category || "General",
    difficulty: row.difficulty || "Easy",
    materials,
    materialsText: materials.join(", "),
    materialItems: materials,
    tools,
    toolsText: tools.join(", "),
    tags,
    estimatedTimeMinutes,
    time: estimatedTimeMinutes < 60 ? `${estimatedTimeMinutes} min` : `${Math.round(estimatedTimeMinutes / 60)} hr`,
    safetyNotes,
    sourceName,
    sourceUrl,
    sourceLicense,
    thumbnailUrl,
    image: thumbnailUrl,
    summary: row.summary || row.description || "",
    description: row.summary || row.description || "",
    instructionsMode,
    instructionDisplayMode: isNative ? "native" : "placeholder",
    steps: isNative ? (row.steps || []) : generatePlaceholderSteps(blueprintStub),
    tips: safetyNotes,
    builds: Number(row.builds || 0),
    headerBg: row.header_bg || row.headerBg || "#ede3bd",
    matchReasons: row.matchReasons || row.match_reasons || [],
    curationStatus: row.curation_status || row.curationStatus || "approved",
    licenseType: row.license_type || row.licenseType || "unknown",
    thumbnailLicense: row.thumbnail_license || row.thumbnailLicense || null,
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
    beforeImg: row.before_image || row.beforeImg || "",
    afterImg: row.after_image || row.afterImg || row.image || "",
    caption: row.caption || "",
    likes: Number(row.likes || 0),
    ecoPoints: Number(row.eco_points || row.ecoPoints || 0),
    verified: Boolean(row.verified),
    note: row.note || "",
    galleryImages: row.gallery_images || row.galleryImages || [],
  };
}

async function fetchFromBackend(path, options) {
  if (!API_BASE_URL) {
    throw new Error("Backend URL not configured");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, options);
  if (!response.ok) {
    let message = `Backend request failed for ${path}`;
    try {
      const payload = await response.json();
      message = payload?.detail || message;
    } catch {
      // Keep the default message.
    }
    throw new Error(message);
  }

  return response.json();
}

function delay(data, ms = 160) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), ms);
  });
}

function normalizeMaterialQuery(materials) {
  return asArray(materials).join(",");
}

function buildBlueprintQuery(options = {}) {
  const params = new URLSearchParams();
  const materialQuery = normalizeMaterialQuery(options.materials);

  if (options.q) params.set("q", options.q);
  if (materialQuery) params.set("materials", materialQuery);
  if (options.category && options.category !== "All") params.set("category", options.category);
  if (options.difficulty && options.difficulty !== "All") params.set("difficulty", options.difficulty);
  if (options.source && options.source !== "All") params.set("source", options.source);
  if (options.timeMax && options.timeMax !== "Any") params.set("timeMax", options.timeMax);
  if (options.sort) params.set("sort", options.sort);

  const query = params.toString();
  return query ? `/api/v1/blueprints?${query}` : "/api/v1/blueprints";
}

async function fetchSeedBlueprints() {
  const response = await fetch(SEED_BLUEPRINT_URL);
  if (!response.ok) {
    throw new Error("Seed blueprint catalog could not be loaded.");
  }
  const data = await response.json();
  return data.map(normalizeBlueprint);
}

function getSearchBlob(blueprint) {
  return [
    blueprint.title,
    blueprint.summary,
    blueprint.category,
    blueprint.difficulty,
    blueprint.sourceName,
    ...blueprint.materials,
    ...blueprint.tools,
    ...blueprint.tags,
  ]
    .join(" ")
    .toLowerCase();
}

function splitTerms(value) {
  return asArray(String(value || "").replace(/\s+/g, ",")).map((item) => item.toLowerCase());
}

function filterBlueprints(blueprints, options = {}) {
  const qTerms = splitTerms(options.q);
  const materialTerms = splitTerms(options.materials);

  return blueprints
    .map((blueprint) => {
      const blob = getSearchBlob(blueprint);
      const matchReasons = [];

      if (qTerms.length && !qTerms.some((term) => blob.includes(term))) return null;
      if (qTerms.length) matchReasons.push(`Matches search: ${qTerms.slice(0, 3).join(", ")}`);

      if (materialTerms.length && !materialTerms.some((term) => blob.includes(term))) return null;
      if (materialTerms.length) {
        const matched = materialTerms.filter((term) => blob.includes(term));
        matchReasons.push(`Uses material: ${(matched.length ? matched : materialTerms).slice(0, 3).join(", ")}`);
      }

      if (options.category && options.category !== "All" && blueprint.category !== options.category) return null;
      if (options.difficulty && options.difficulty !== "All" && blueprint.difficulty !== options.difficulty) return null;
      if (options.source && options.source !== "All" && blueprint.sourceName !== options.source) return null;
      if (options.timeMax && options.timeMax !== "Any" && blueprint.estimatedTimeMinutes > Number(options.timeMax)) {
        return null;
      }

      return {
        ...blueprint,
        matchReasons: matchReasons.length ? matchReasons : ["Curated for upcycling discovery"],
      };
    })
    .filter(Boolean)
    .sort((a, b) => {
      if (options.sort === "quickest") return a.estimatedTimeMinutes - b.estimatedTimeMinutes;
      if (options.sort === "difficulty") {
        const rank = { Easy: 1, Medium: 2, Hard: 3 };
        return (rank[a.difficulty] || 9) - (rank[b.difficulty] || 9);
      }
      if (options.sort === "source") return `${a.sourceName}${a.title}`.localeCompare(`${b.sourceName}${b.title}`);
      if (options.sort === "name") return a.title.localeCompare(b.title);
      return a.estimatedTimeMinutes - b.estimatedTimeMinutes;
    });
}

function fallbackScanFile(file) {
  const name = file?.name?.toLowerCase() || "";
  const matches = [
    ["cardboard", "Cardboard"],
    ["box", "Cardboard"],
    ["glass", "Glass Jar"],
    ["jar", "Glass Jar"],
    ["bottle", "Plastic Bottle"],
    ["plastic", "Plastic Bottle"],
    ["denim", "Old Denim"],
    ["jeans", "Old Denim"],
    ["tin", "Tin Can"],
    ["can", "Tin Can"],
    ["cork", "Wine Cork"],
    ["wood", "Scrap Wood"],
    ["fabric", "Fabric Scrap"],
  ];

  const labels = matches
    .filter(([keyword]) => name.includes(keyword))
    .map(([, label]) => label);

  const uniqueLabels = labels.length ? [...new Set(labels)] : ["Cardboard", "Glass Jar"];

  return {
    materials: uniqueLabels.slice(0, 4).map((label, index) => ({
      label,
      confidence: Math.max(0.52, 0.82 - index * 0.1),
    })),
    source: "fallback",
  };
}

export function fetchFeaturedBlueprints() {
  return (async () => {
    try {
      const backendData = await fetchFromBackend("/api/v1/featured-blueprints");
      return backendData.map(normalizeBlueprint).slice(0, 6);
    } catch {
      try {
        return delay((await fetchSeedBlueprints()).slice(0, 6));
      } catch {
        // try Supabase below
      }

      try {
        if (hasSupabaseConfig && supabase) {
          const { data, error } = await supabase
            .from("blueprints")
            .select("*")
            .order("id", { ascending: true })
            .limit(6);

          if (!error && data) {
            return data.map(normalizeBlueprint);
          }
        }
      } catch {
        // ignore and fall back
      }
      return [];
    }
  })();
}

export function fetchRecentPosts() {
  return (async () => {
    try {
      return await fetchFromBackend("/api/v1/recent-posts");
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
              likes: Number(item.likes || 0),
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

export function fetchAllBlueprints(options = {}) {
  return (async () => {
    try {
      const backendData = await fetchFromBackend(buildBlueprintQuery(options));
      return backendData.map(normalizeBlueprint);
    } catch {
      try {
        return delay(filterBlueprints(await fetchSeedBlueprints(), options));
      } catch {
        // try Supabase below
      }

      try {
        if (hasSupabaseConfig && supabase) {
          const { data, error } = await supabase
            .from("blueprints")
            .select("*")
            .order("id", { ascending: true });

          if (!error && data) {
            return filterBlueprints(data.map(normalizeBlueprint), options);
          }
        }
      } catch {
        // ignore and fall back
      }
      return [];
    }
  })();
}

export function fetchBlueprintById(id) {
  return (async () => {
    const numericId = Number(id);

    try {
      const backendData = await fetchFromBackend(`/api/v1/blueprints/${numericId}`);
      return normalizeBlueprint(backendData);
    } catch {
      try {
        const blueprint = (await fetchSeedBlueprints()).find((item) => item.id === numericId) || null;
        if (blueprint) return delay(blueprint);
      } catch {
        // try Supabase below
      }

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
      return null;
    }
  })();
}

export function fetchGalleryPosts() {
  return (async () => {
    try {
      const backendData = await fetchFromBackend("/api/v1/gallery-posts");
      return backendData.map(normalizeGalleryPost);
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
      return normalizeGalleryPost(backendData);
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

export async function scanMaterials(file) {
  if (!file) {
    throw new Error("Choose an image before scanning.");
  }

  if (!file.type?.startsWith("image/")) {
    throw new Error("Upload an image file to scan.");
  }

  try {
    const formData = new FormData();
    formData.append("file", file);
    return await fetchFromBackend("/api/v1/scan", {
      method: "POST",
      body: formData,
    });
  } catch {
    return delay(fallbackScanFile(file), 300);
  }
}

async function uploadGalleryImage(file, userId, kind) {
  if (!file) return "";
  if (!(hasSupabaseConfig && supabase)) {
    throw new Error("Supabase Storage is not configured.");
  }

  const extension = file.name.split(".").pop() || "jpg";
  const path = `${userId}/${Date.now()}-${kind}.${extension}`;
  const { error } = await supabase.storage.from(GALLERY_BUCKET).upload(path, file, {
    cacheControl: "3600",
    upsert: false,
  });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage.from(GALLERY_BUCKET).getPublicUrl(path);
  return data?.publicUrl || "";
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
  const beforeImage =
    postData.before_image ||
    (await uploadGalleryImage(postData.beforeFile, user.id, "before"));
  const afterImage =
    postData.after_image ||
    (await uploadGalleryImage(postData.afterFile, user.id, "after"));

  const galleryImages = [beforeImage, afterImage].filter(Boolean);

  const { data, error } = await supabase
    .from("gallery_posts")
    .insert({
      user_id: user.id,
      user_name: user.user_metadata?.full_name || user.user_metadata?.name || user.email,
      blueprint_title: postData.blueprint_title || "",
      category: postData.category || "Home Decor",
      before_image: beforeImage,
      after_image: afterImage,
      caption: postData.caption || "",
      likes: 0,
      eco_points: Number(postData.eco_points || 0),
      verified: false,
      note: postData.note || "",
      gallery_images: galleryImages,
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return normalizeGalleryPost(data);
}
