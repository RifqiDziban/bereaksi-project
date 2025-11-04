import { create } from "zustand";

export const useAuthStore = create((set) => ({
  isAuthenticated: false,

  login: () => {
    set({ isAuthenticated: true });
    localStorage.setItem("auth", "true");
  },

  logout: () => {
    set({ isAuthenticated: false });
    localStorage.removeItem("auth");
  },

  initializeAuth: () => {
  const savedAuth = localStorage.getItem("auth");

  set({
    isAuthenticated: savedAuth === "true",
    isLoading: false
    });
  },

  isLoading: true,

}));
