"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Movie } from "@/data/movies";

export type Profile = { id: string; name: string; color: string };

export const PROFILE_COLORS = [
  "#2563eb",
  "#dc2626",
  "#16a34a",
  "#d97706",
  "#9333ea",
  "#db2777",
];
export const MAX_PROFILES = 5;

type State = {
  profiles: Profile[];
  activeId: string | null;
  lists: Record<string, Movie[]>;
};

type Ctx = {
  ready: boolean;
  profiles: Profile[];
  active: Profile | null;
  manageMode: boolean;
  list: Movie[];
  inList: (m: Movie) => boolean;
  toggleList: (m: Movie) => void;
  selectProfile: (id: string) => void;
  switchProfile: (manage?: boolean) => void;
  addProfile: (name: string, color: string) => void;
  renameProfile: (id: string, name: string) => void;
  deleteProfile: (id: string) => void;
};

const AppContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "modo-state-v1";

const keyOf = (m: Movie) => `${m.type ?? "movie"}-${m.id}`;
const newId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>({
    profiles: [],
    activeId: null,
    lists: {},
  });
  const [ready, setReady] = useState(false);
  const [manageMode, setManageMode] = useState(false);

  // Load saved data once, in the browser
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const profiles: Profile[] = Array.isArray(parsed.profiles)
          ? parsed.profiles
          : [];
        const activeId = profiles.some((p) => p.id === parsed.activeId)
          ? (parsed.activeId as string)
          : null;
        setState({ profiles, activeId, lists: parsed.lists ?? {} });
      }
    } catch {
      // ignore corrupted data
    }
    setReady(true);
  }, []);

  // Save on every change
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage full or blocked
    }
  }, [state, ready]);

  const selectProfile = useCallback((id: string) => {
    setState((s) => ({ ...s, activeId: id }));
    setManageMode(false);
  }, []);

  const switchProfile = useCallback((manage = false) => {
    setState((s) => ({ ...s, activeId: null }));
    setManageMode(manage);
  }, []);

  const addProfile = useCallback((name: string, color: string) => {
    const clean = name.trim().slice(0, 20);
    if (!clean) return;
    setState((s) => {
      if (s.profiles.length >= MAX_PROFILES) return s;
      return {
        ...s,
        profiles: [...s.profiles, { id: newId(), name: clean, color }],
      };
    });
  }, []);

  const renameProfile = useCallback((id: string, name: string) => {
    const clean = name.trim().slice(0, 20);
    if (!clean) return;
    setState((s) => ({
      ...s,
      profiles: s.profiles.map((p) => (p.id === id ? { ...p, name: clean } : p)),
    }));
  }, []);

  const deleteProfile = useCallback((id: string) => {
    setState((s) => {
      if (s.profiles.length <= 1) return s; // always keep one profile
      const lists = { ...s.lists };
      delete lists[id];
      return {
        profiles: s.profiles.filter((p) => p.id !== id),
        activeId: s.activeId === id ? null : s.activeId,
        lists,
      };
    });
  }, []);

  const toggleList = useCallback((m: Movie) => {
    setState((s) => {
      if (!s.activeId) return s;
      const current = s.lists[s.activeId] ?? [];
      const k = keyOf(m);
      const exists = current.some((x) => keyOf(x) === k);
      const slim: Movie = {
        id: m.id,
        title: m.title,
        description: m.description,
        category: "My List",
        from: m.from,
        to: m.to,
        backdrop: m.backdrop,
        poster: m.poster,
        thumb: m.thumb,
        type: m.type,
      };
      const next = exists
        ? current.filter((x) => keyOf(x) !== k)
        : [slim, ...current];
      return { ...s, lists: { ...s.lists, [s.activeId]: next } };
    });
  }, []);

  const value = useMemo<Ctx>(() => {
    const active = state.profiles.find((p) => p.id === state.activeId) ?? null;
    const list = active ? state.lists[active.id] ?? [] : [];
    return {
      ready,
      profiles: state.profiles,
      active,
      manageMode,
      list,
      inList: (m) => list.some((x) => keyOf(x) === keyOf(m)),
      toggleList,
      selectProfile,
      switchProfile,
      addProfile,
      renameProfile,
      deleteProfile,
    };
  }, [
    state,
    ready,
    manageMode,
    toggleList,
    selectProfile,
    switchProfile,
    addProfile,
    renameProfile,
    deleteProfile,
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}