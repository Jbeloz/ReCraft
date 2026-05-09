import { hasSupabaseConfig, supabase } from "./supabaseClient";

const USER_KEY = "recraft_user";

function mapUser(authUser, profileRow) {
  const name =
    profileRow?.name ||
    authUser?.user_metadata?.name ||
    authUser?.email?.split("@")[0] ||
    "Maker";

  const ecoPoints = Number(profileRow?.eco_points ?? 0);

  return {
    id: authUser?.id || profileRow?.id || null,
    name,
    email: authUser?.email || profileRow?.email || "",
    initials: (name || "US").slice(0, 2).toUpperCase(),
    ecoPoints,
    level: Math.max(1, Math.floor(ecoPoints / 100) + 1)
  };
}

export async function saveUser(userData) {
  if (hasSupabaseConfig && supabase) {
    const mode = userData.mode || "signin";

    if (!userData.password) {
      const userRes = await supabase.auth.getUser();
      const authUser = userRes.data?.user;

      if (authUser) {
        const profilePayload = {
          id: authUser.id,
          email: userData.email || authUser.email,
          name: userData.name || authUser.user_metadata?.name || authUser.email?.split("@")[0] || "Maker"
        };

        let profileRow = null;
        const upsertRes = await supabase
          .from("profiles")
          .upsert(profilePayload, { onConflict: "id" })
          .select()
          .single();

        if (!upsertRes.error) {
          profileRow = upsertRes.data;
        }

        const user = mapUser(authUser, profileRow);
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        return user;
      }
    }

    if (userData.password) {
      const authResult =
        mode === "signup"
          ? await supabase.auth.signUp({
              email: userData.email,
              password: userData.password,
              options: {
                data: {
                  name: userData.name || userData.email.split("@")[0]
                }
              }
            })
          : await supabase.auth.signInWithPassword({
              email: userData.email,
              password: userData.password
            });

      if (authResult.error) {
        throw authResult.error;
      }

      const authUser = authResult.data?.user;

      if (!authUser) {
        throw new Error("Auth response did not return a user.");
      }

      if (mode === "signup" && !authResult.data?.session) {
        localStorage.removeItem(USER_KEY);
        return {
          ...mapUser(authUser, null),
          pendingVerification: true
        };
      }

      const profilePayload = {
        id: authUser.id,
        email: authUser.email,
        name: userData.name || authUser.user_metadata?.name || authUser.email?.split("@")[0] || "Maker"
      };

      let profileRow = null;
      const upsertRes = await supabase
        .from("profiles")
        .upsert(profilePayload, { onConflict: "id" })
        .select()
        .single();

      if (!upsertRes.error) {
        profileRow = upsertRes.data;
      }

      const user = mapUser(authUser, profileRow);
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      return user;
    }
  }

  const user = {
    name: userData.name,
    email: userData.email,
    initials: (userData.name || "US").slice(0, 2).toUpperCase(),
    ecoPoints: 0,
    level: 1
  };

  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return user;
}

export function loadUser() {
  try {
    const stored = localStorage.getItem(USER_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export async function syncUserFromSession() {
  if (!(hasSupabaseConfig && supabase)) {
    return loadUser();
  }

  const userRes = await supabase.auth.getUser();
  const authUser = userRes.data?.user;

  if (!authUser) {
    localStorage.removeItem(USER_KEY);
    return null;
  }

  let profileRow = null;
  const profileRes = await supabase
    .from("profiles")
    .select("*")
    .eq("id", authUser.id)
    .single();

  if (!profileRes.error) {
    profileRow = profileRes.data;
  }

  const user = mapUser(authUser, profileRow);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return user;
}

export async function clearUser() {
  if (hasSupabaseConfig && supabase) {
    try {
      await supabase.auth.signOut();
    } catch {
      // Ignore sign-out network issues and still clear local cache.
    }
  }
  localStorage.removeItem(USER_KEY);
}

export async function addEcoPoints(points) {
  const amount = Math.max(0, Number(points || 0));
  const currentUser = loadUser();

  if (!amount) {
    return currentUser;
  }

  if (hasSupabaseConfig && supabase) {
    const userRes = await supabase.auth.getUser();
    const authUser = userRes.data?.user;

    if (!authUser) {
      throw new Error("User is not authenticated");
    }

    const profileRes = await supabase
      .from("profiles")
      .select("*")
      .eq("id", authUser.id)
      .single();

    const currentPoints = Number(profileRes.data?.eco_points || 0);
    const nextPoints = currentPoints + amount;

    const updateRes = await supabase
      .from("profiles")
      .upsert(
        {
          id: authUser.id,
          email: authUser.email,
          name: profileRes.data?.name || authUser.user_metadata?.name || authUser.email?.split("@")[0] || "Maker",
          eco_points: nextPoints,
        },
        { onConflict: "id" }
      )
      .select()
      .single();

    if (updateRes.error) {
      throw updateRes.error;
    }

    const user = mapUser(authUser, updateRes.data);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    return user;
  }

  if (!currentUser) {
    throw new Error("User is not authenticated");
  }

  const updated = {
    ...currentUser,
    ecoPoints: Number(currentUser.ecoPoints || 0) + amount,
  };
  updated.level = Math.max(1, Math.floor(updated.ecoPoints / 100) + 1);
  localStorage.setItem(USER_KEY, JSON.stringify(updated));
  return updated;
}
