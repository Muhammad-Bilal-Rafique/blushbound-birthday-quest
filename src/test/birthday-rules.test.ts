import { createElement } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { birthdayContent, validateBirthdayContent, type ChapterId } from "@/data/birthday-content";
import { FinalArrangement } from "@/components/adventure/games";
import {
  collectReason,
  completeProgress,
  initialProgress,
  isChapterUnlocked,
  normalizeProgress,
  type Progress,
} from "@/store/game-store";
describe("Birthday adventure rules", () => {
  it("starts with only chapter 1 unlocked", () => {
    expect([1, 2, 3, 4, 5, 6].filter((id) => isChapterUnlocked(id as ChapterId, []))).toEqual([1]);
  });
  it("completing a chapter unlocks only the next chapter and preserves earlier access", () => {
    const state = completeProgress({ ...initialProgress, gameCompleted: [1] }, 1);
    expect(state.completed).toEqual([1]);
    expect(isChapterUnlocked(1, state.completed)).toBe(true);
    expect(isChapterUnlocked(2, state.completed)).toBe(true);
    expect(isChapterUnlocked(3, state.completed)).toBe(false);
  });
  it("locked chapters cannot be completed", () => {
    expect(completeProgress({ ...initialProgress, gameCompleted: [6] }, 6).completed).toEqual([]);
  });
  it("a chapter needs its game completed before claiming its reward", () => {
    expect(completeProgress({ ...initialProgress }, 1).rewards).toEqual([]);
  });
  it("revisiting cannot duplicate rewards or completed chapters", () => {
    const first = completeProgress({ ...initialProgress, gameCompleted: [1] }, 1);
    expect(completeProgress(first, 1).rewards).toEqual(["first-bloom"]);
    expect(completeProgress(first, 1).completed).toEqual([1]);
  });
  it("contains exactly twenty unique collectibles", () => {
    expect(birthdayContent.reasons).toHaveLength(20);
    expect(new Set(birthdayContent.reasons.map((r) => r.id)).size).toBe(20);
  });
  it("a collectible can be collected only once", () => {
    const state = { ...initialProgress, completed: [1] as ChapterId[] };
    expect(collectReason(collectReason(state, "reason-01"), "reason-01").reasons).toEqual([
      "reason-01",
    ]);
  });
  it("rejects nonexistent collectibles and locked reason collection", () => {
    expect(collectReason({ ...initialProgress }, "reason-01").reasons).toEqual([]);
    expect(collectReason({ ...initialProgress, completed: [1] }, "unknown").reasons).toEqual([]);
  });
  it("each chapter has a unique question with four options and one valid correct answer", () => {
    expect(birthdayContent.chapters).toHaveLength(6);
    expect(new Set(birthdayContent.chapters.map((chapter) => chapter.question.text)).size).toBe(6);
    for (const c of birthdayContent.chapters) {
      expect(c.question.options).toHaveLength(4);
      expect(c.question.options.filter((o) => o.id === c.question.correctOptionId)).toHaveLength(1);
    }
  });
  it("the birthday game has five activities and the floral game has five valid steps", () => {
    expect(birthdayContent.birthdayActivities).toHaveLength(5);
    expect(birthdayContent.flowerPattern.sequence).toEqual([
      "rose",
      "daisy",
      "tulip",
      "peony",
      "lily",
    ]);
  });
  it("finishing all six chapters earns six unique rewards", () => {
    let progress: Progress = { ...initialProgress };
    for (const id of [1, 2, 3, 4, 5, 6] as ChapterId[])
      progress = completeProgress(
        { ...progress, gameCompleted: [...progress.gameCompleted, id] },
        id,
      );
    expect(progress.completed).toEqual([1, 2, 3, 4, 5, 6]);
    expect(new Set(progress.rewards).size).toBe(6);
  });
  it("lets the final chapter continue without arranging keepsakes", () => {
    const onDone = vi.fn();
    render(createElement(FinalArrangement, { onDone }));
    expect(screen.queryByText(/keepsakes woven together/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /a little question/i }));
    expect(onDone).toHaveBeenCalledOnce();
  });
  it("saved progress reads back with completed chapters and twenty collected reasons", () => {
    const state = {
      ...initialProgress,
      introSeen: true,
      completed: [1, 2] as ChapterId[],
      gameCompleted: [1, 2] as ChapterId[],
      reasons: birthdayContent.reasons.map((r) => r.id),
      currentChapter: 3 as ChapterId,
    };
    const restored = normalizeProgress(JSON.parse(JSON.stringify(state)));
    expect(restored.completed).toEqual([1, 2]);
    expect(restored.reasons).toHaveLength(20);
    expect(restored.currentChapter).toBe(3);
  });
  it("malformed storage cannot unlock out-of-sequence chapters", () => {
    expect(
      normalizeProgress({ completed: [3, 6], currentChapter: 6, reasons: ["reason-01"] }).completed,
    ).toEqual([]);
    expect(normalizeProgress({ completed: [3, 6], currentChapter: 6 }).currentChapter).toBeNull();
  });
  it("reset defaults clear rewards, reasons, games and return to the opening", () => {
    expect(initialProgress).toEqual({
      introSeen: false,
      completed: [],
      gameCompleted: [],
      reasons: [],
      rewards: [],
      currentChapter: null,
    });
  });
  it("configuration checks flag placeholders and bad answer IDs without crashing", () => {
    expect(validateBirthdayContent(birthdayContent)).toEqual([]);
    const bad = structuredClone(birthdayContent);
    const first = bad.chapters[0];
    if (!first) throw new Error("Missing test fixture");
    first.question.correctOptionId = "invalid";
    expect(validateBirthdayContent(bad).some((w) => w.includes("invalid correctOptionId"))).toBe(
      true,
    );
  });
});
