import { create } from "zustand";

export const useUsersStore = create((set) => ({
  users: [],
  addUser: (user) =>
    set((state) => ({
      users: [...state.users, { id: Date.now(), ...user }],
    })),
  removeUser: (id) =>
    set((state) => ({
      users: state.users.filter((item) => item.id !== id),
    })),
}));
