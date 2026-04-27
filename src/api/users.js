const USER_KEY = "recraft_user";

export function saveUser(userData) {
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

export function clearUser() {
  localStorage.removeItem(USER_KEY);
}
