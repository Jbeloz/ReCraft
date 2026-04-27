// User helpers used by AuthContext — keeps storage logic out of the context file

export function saveUser(userData) {
  const user = {
    name: userData.name,
    email: userData.email,
    initials: userData.name.slice(0, 2).toUpperCase(),
    ecoPoints: 0,
    level: 1,
  };
  localStorage.setItem('recraft_user', JSON.stringify(user));
  return user;
}

export function loadUser() {
  try {
    const stored = localStorage.getItem('recraft_user');
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function clearUser() {
  localStorage.removeItem('recraft_user');
}
