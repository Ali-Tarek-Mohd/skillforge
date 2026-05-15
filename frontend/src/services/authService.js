import api from "./api";

// Saves login data in localStorage
export function saveAuthData(token, user) {
  localStorage.setItem("skillforgeToken", token);
  localStorage.setItem("skillforgeUser", JSON.stringify(user));
}

// Gets the saved logged-in user
export function getStoredUser() {
  const user = localStorage.getItem("skillforgeUser");

  if (!user) {
    return null;
  }

  return JSON.parse(user);
}

// Gets the saved JWT token
export function getStoredToken() {
  return localStorage.getItem("skillforgeToken");
}

// Checks if the user is currently logged in
export function isAuthenticated() {
  return Boolean(getStoredToken());
}

// Removes login data from localStorage
export function logout() {
  localStorage.removeItem("skillforgeToken");
  localStorage.removeItem("skillforgeUser");
}

// Calls backend register endpoint
export async function registerUser(formData) {
  const response = await api.post("/auth/register", formData);
  return response.data;
}

// Calls backend login endpoint
export async function loginUser(formData) {
  const response = await api.post("/auth/login", formData);
  return response.data;
}