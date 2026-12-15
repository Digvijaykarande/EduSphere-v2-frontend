import { create } from "zustand";
import { api } from "@/lib/api";

/** Real notifications from the API (no seeded/demo entries). */
export const useNotificationStore = create((set, get) => ({
  items: [],
  unread: 0,
  loading: false,

  fetch: async () => {
    try {
      set({ loading: true });
      const res = await api.getNotifications();
      set({ items: res.data.items || [], unread: res.data.unread || 0 });
    } catch {
      /* silent: the bell must never break the page */
    } finally {
      set({ loading: false });
    }
  },

  markRead: async (id) => {
    const target = get().items.find((n) => n._id === id);
    if (!target || target.readAt) return;
    set((s) => ({
      items: s.items.map((n) => (n._id === id ? { ...n, readAt: new Date().toISOString() } : n)),
      unread: Math.max(0, s.unread - 1),
    }));
    try {
      await api.markNotificationRead(id);
    } catch {
      get().fetch();
    }
  },

  markAllRead: async () => {
    set((s) => ({
      items: s.items.map((n) => ({ ...n, readAt: n.readAt || new Date().toISOString() })),
      unread: 0,
    }));
    try {
      await api.markAllNotificationsRead();
    } catch {
      get().fetch();
    }
  },

  reset: () => set({ items: [], unread: 0 }),
}));
