import { create } from "zustand";
import { persist } from "zustand/middleware";
import { birthdayContent, getChapter, type ChapterId } from "@/data/birthday-content";
export const SAVE_KEY = "a-little-world-of-us-v1";
export interface Progress {
  introSeen: boolean;
  completed: ChapterId[];
  gameCompleted: ChapterId[];
  reasons: string[];
  rewards: string[];
  currentChapter: ChapterId | null;
}
export const initialProgress: Progress = {
  introSeen: false,
  completed: [],
  gameCompleted: [],
  reasons: [],
  rewards: [],
  currentChapter: null,
};
export function isChapterUnlocked(id: ChapterId, completed: ChapterId[]): boolean {
  return id === 1 || completed.includes((id - 1) as ChapterId);
}
export function completeProgress(state: Progress, id: ChapterId): Progress {
  if (!isChapterUnlocked(id, state.completed) || !state.gameCompleted.includes(id)) return state;
  return {
    ...state,
    completed: [...new Set([...state.completed, id])],
    rewards: [...new Set([...state.rewards, getChapter(id).reward.id])],
  };
}
export function collectReason(state: Progress, id: string): Progress {
  if (
    !isChapterUnlocked(2, state.completed) ||
    !birthdayContent.reasons.some((reason) => reason.id === id)
  )
    return state;
  return { ...state, reasons: [...new Set([...state.reasons, id])] };
}
/** Normalize only public IDs; never read or write any private content into the saved progress. */
export function normalizeProgress(value: unknown): Progress {
  if (!value || typeof value !== "object") return { ...initialProgress };
  const raw = value as Record<string, unknown>;
  const validIds = (list: unknown): ChapterId[] =>
    Array.isArray(list)
      ? [
          ...new Set(
            list.filter((id): id is ChapterId => Number.isInteger(id) && id >= 1 && id <= 6),
          ),
        ]
      : [];
  const completed: ChapterId[] = [];
  for (const id of [1, 2, 3, 4, 5, 6] as ChapterId[]) {
    if (validIds(raw["completed"]).includes(id) && isChapterUnlocked(id, completed))
      completed.push(id);
    else break;
  }
  const reasons = Array.isArray(raw["reasons"])
    ? birthdayContent.reasons
        .filter((reason) => (raw["reasons"] as unknown[]).includes(reason.id))
        .map((reason) => reason.id)
    : [];
  const current = raw["currentChapter"];
  return {
    introSeen: raw["introSeen"] === true,
    completed,
    gameCompleted: validIds(raw["gameCompleted"]).filter((id) => isChapterUnlocked(id, completed)),
    reasons: isChapterUnlocked(2, completed) ? reasons : [],
    rewards: completed.map((id) => getChapter(id).reward.id),
    currentChapter:
      typeof current === "number" &&
      current >= 1 &&
      current <= 6 &&
      isChapterUnlocked(current as ChapterId, completed)
        ? (current as ChapterId)
        : null,
  };
}
interface GameStore extends Progress {
  hydrated: boolean;
  markHydrated: () => void;
  begin: () => void;
  openChapter: (id: ChapterId) => void;
  backToMap: () => void;
  finishGame: (id: ChapterId) => void;
  collect: (id: string) => void;
  complete: (id: ChapterId) => void;
  reset: () => void;
}
export const useGameStore = create<GameStore>()(
  persist(
    (set) => ({
      ...initialProgress,
      hydrated: false,
      markHydrated: () => set({ hydrated: true }),
      begin: () => set({ introSeen: true }),
      openChapter: (id) =>
        set((state) =>
          isChapterUnlocked(id, state.completed) ? { currentChapter: id, introSeen: true } : {},
        ),
      backToMap: () => set({ currentChapter: null }),
      finishGame: (id) =>
        set((state) =>
          isChapterUnlocked(id, state.completed)
            ? { gameCompleted: [...new Set([...state.gameCompleted, id])] }
            : {},
        ),
      collect: (id) => set((state) => collectReason(state, id)),
      complete: (id) => set((state) => completeProgress(state, id)),
      reset: () => set({ ...initialProgress, hydrated: true }),
    }),
    {
      name: SAVE_KEY,
      skipHydration: true,
      partialize: ({ introSeen, completed, gameCompleted, reasons, rewards, currentChapter }) => ({
        introSeen,
        completed,
        gameCompleted,
        reasons,
        rewards,
        currentChapter,
      }),
      merge: (persisted, current) => ({ ...current, ...normalizeProgress(persisted) }),
    },
  ),
);
