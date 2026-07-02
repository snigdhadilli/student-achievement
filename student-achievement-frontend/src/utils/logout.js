export const logout = (navigate) => {
  // ❌ DO NOT clear entire localStorage

  // ✅ only remove session data
  localStorage.removeItem("user");
  localStorage.removeItem("role");
  localStorage.removeItem("isLoggedIn");

  // redirect
  navigate("/login", { replace: true });
};