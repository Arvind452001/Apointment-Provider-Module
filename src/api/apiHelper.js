export const logout = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("authToken");
};

export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

export const isAuthenticated = () => {
  return !!localStorage.getItem("authToken");
};