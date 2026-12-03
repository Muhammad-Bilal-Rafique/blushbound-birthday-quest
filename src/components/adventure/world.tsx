import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Flower2,
  LockKeyhole,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  Map,
  Gift,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  birthdayContent,
  getChapter,
  validateBirthdayContent,
  type ChapterId,
} from "@/data/birthday-content";
import { isChapterUnlocked, useGameStore } from "@/store/game-store";
import { Butterfly, DestinationArt, Flower, GardenBackdrop } from "./artwork";
import { ChapterGame } from "./games";
function IconControl({
  label,
  children,
  onClick,
}: {
  label: string;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <span className="icon-wrap">
      <Button variant="storyIcon" size="icon" aria-label={label} onClick={onClick}>
        {children}
      </Button>
      <span className="icon-tooltip" role="tooltip">
        {label}
      </span>
    </span>
  );
}
function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <i key={i} className={`petal petal-${i}`} />
      ))}
    </div>
  );
}
function Intro({ onBegin }: { onBegin: () => void }) {
  const reduced = useReducedMotion();
  return (
    <motion.main
      className="intro-scene"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Petals />
      <div className="intro-frame" />
      <DestinationArt chapter={1} className="intro-arch" />
      <DestinationArt chapter={6} className="intro-roses" />
      <motion.div
        className="intro-content"
        initial={reduced ? false : { opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: reduced ? 0 : 0.2 }}
      >
        <Flower />
        <div className="eyebrow">A twentieth birthday adventure</div>
        <h1>
          A Little World
          <br />
          <span>of Us</span>
        </h1>
        <p>{birthdayContent.subtitle}</p>
        <Button variant="storybook" onClick={onBegin}>
          Begin the Adventure <ArrowRight />
        </Button>
        <span className="intro-dedication">
          SIX CHAPTERS · TWENTY LITTLE REASONS · ONE SPECIAL DAY
        </span>
      </motion.div>
      <Button variant="link" className="skip-intro" onClick={onBegin}>
        Skip intro <ArrowRight size={12} />
      </Button>
    </motion.main>
  );
}
function AdventureMap({ onLocked }: { onLocked: () => void }) {
  const completed = useGameStore((s) => s.completed),
    reasons = useGameStore((s) => s.reasons),
    open = useGameStore((s) => s.openChapter);
  return (
    <main>
      <section className="map-heading">
        <Flower className="heading-flower" />
        <Butterfly className="heading-butterfly" />
        <div className="eyebrow">Your little birthday adventure</div>
        <h1>{birthdayContent.title}</h1>
        <p>{birthdayContent.subtitle}</p>
        <div className="progress-row">
          <span className="progress-item">
            <BookOpen />
            {completed.length} of 6 chapters
            <span className="chapter-progress" aria-hidden="true">
              {Array.from({ length: 6 }, (_, i) => (
                <i key={i} className={i < completed.length ? "filled" : ""} />
              ))}
            </span>
          </span>
          <i className="progress-divider" />
          <span className="progress-item">
            <Flower2 />
            {reasons.length} of 20 little blooms
          </span>
        </div>
      </section>
      <section className="garden-map" aria-label="Storybook garden map">
        <GardenBackdrop />
        <GardenBackdrop mobile />
        {birthdayContent.chapters.map((chapter) => {
          const unlocked = isChapterUnlocked(chapter.id, completed),
            done = completed.includes(chapter.id);
          return (
            <div
              key={chapter.id}
              className={`destination destination-${chapter.id} ${!unlocked ? "locked" : ""}`}
            >
              <Button
                variant="garden"
                className="destination-control"
                aria-label={`Chapter ${chapter.id}: ${chapter.title}${!unlocked ? ", locked" : done ? ", completed" : ""}`}
                onClick={() => (unlocked ? open(chapter.id) : onLocked())}
              >
                <DestinationArt chapter={chapter.id} />
                <span className="chapter-number">
                  CHAPTER {String(chapter.id).padStart(2, "0")}
                </span>
                <h2>{chapter.title}</h2>
                <p>{chapter.subtitle}</p>
                <span className={`destination-state ${done ? "complete" : unlocked ? "open" : ""}`}>
                  {done ? (
                    <>
                      <Check />
                      Chapter complete
                    </>
                  ) : unlocked ? (
                    <>
                      <Sparkles />
                      Your journey begins here
                    </>
                  ) : (
                    <>
                      <LockKeyhole />A little further along
                    </>
                  )}
                </span>
              </Button>
            </div>
          );
        })}
      </section>
      <footer className="world-footer">
        <Sparkles />
        Every little chapter, made with love.
        <Sparkles />
      </footer>
    </main>
  );
}
function Question({
  id,
  onCorrect,
  onReplay,
}: {
  id: ChapterId;
  onCorrect: () => void;
  onReplay: () => void;
}) {
  const question = getChapter(id).question;
  const [answer, setAnswer] = useState<string | null>(null),
    [wrong, setWrong] = useState(false);
  return (
    <section className="quiz-panel">
      <div className="eyebrow">A little question, just for you</div>
      <h2>{question.text}</h2>
      <div className="question-options">
        {question.options.map((option, i) => (
          <Button
            key={option.id}
            variant="garden"
            className={`question-option ${answer === option.id ? "chosen" : ""}`}
            aria-pressed={answer === option.id}
            onClick={() => {
              setAnswer(option.id);
              setWrong(false);
            }}
          >
            <span>{String.fromCharCode(65 + i)}</span>
            {option.text}
          </Button>
        ))}
      </div>
      <p className="game-feedback" role="status">
        {wrong ? (
          <>
            Not quite — you can try again.
            <br />
            {question.incorrectFeedback}
          </>
        ) : (
          ""
        )}
      </p>
      <div className="game-tools">
        <Button variant="storyOutline" onClick={onReplay}>
          <RotateCcw />
          Play again
        </Button>
        <Button
          variant="storybook"
          disabled={answer === null}
          onClick={() => {
            if (answer === question.correctOptionId) onCorrect();
            else setWrong(true);
          }}
        >
          {wrong ? "Try again" : "This is my answer"}
          <ArrowRight />
        </Button>
      </div>
    </section>
  );
}
function ChapterExperience({ id }: { id: ChapterId }) {
  const chapter = getChapter(id),
    back = useGameStore((s) => s.backToMap),
    finishGame = useGameStore((s) => s.finishGame),
    complete = useGameStore((s) => s.complete),
    completed = useGameStore((s) => s.completed),
    games = useGameStore((s) => s.gameCompleted),
    open = useGameStore((s) => s.openChapter);
  const [stage, setStage] = useState<"game" | "question" | "reward" | "complete">(
    completed.includes(id) ? "complete" : games.includes(id) ? "question" : "game",
  );
  const reduced = useReducedMotion();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);
  return (
    <motion.main
      className="chapter-page"
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="chapter-topbar">
        <Button variant="storyOutline" onClick={back}>
          <ArrowLeft />
          Back to the garden
        </Button>
        <span>CHAPTER {String(id).padStart(2, "0")} / 06</span>
      </div>
      <section className="chapter-arrival">
        <DestinationArt chapter={id} />
        <div className="eyebrow">Chapter {String(id).padStart(2, "0")}</div>
        <h1>{chapter.title}</h1>
        <p className="subtitle">{chapter.subtitle}</p>
        <div className="story-copy">
          <p>{chapter.introduction}</p>
          {chapter.story.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </section>
      <div className="step-trail">
        <span className={stage === "game" ? "active" : ""}>A little adventure</span>
        <i />
        <span className={stage === "question" ? "active" : ""}>A little question</span>
        <i />
        <span className={stage === "reward" || stage === "complete" ? "active" : ""}>
          A keepsake
        </span>
      </div>
      {stage === "game" && (
        <ChapterGame
          id={id}
          onDone={() => {
            finishGame(id);
            setStage("question");
          }}
        />
      )}
      {stage === "question" && (
        <Question id={id} onCorrect={() => setStage("reward")} onReplay={() => setStage("game")} />
      )}
      {stage === "reward" && (
        <section className="reward-screen">
          <Flower kind={id % 3} />
          <div className="eyebrow">A keepsake unlocked</div>
          <h2>{chapter.reward.name}</h2>
          <p className="game-feedback">{chapter.question.correctFeedback}</p>
          <div className="private-message">{chapter.reward.message}</div>
          <Button
            variant="storybook"
            onClick={() => {
              complete(id);
              setStage("complete");
            }}
          >
            <Gift />
            Keep this little treasure
          </Button>
        </section>
      )}
      {stage === "complete" && (
        <section className={`reward-screen ${id === 6 ? "final-screen" : ""}`}>
          {id === 6 ? (
            <>
              <DestinationArt chapter={6} />
              <div className="eyebrow">Our little world, in full bloom</div>
              <h2>{birthdayContent.final.title}</h2>
              <p className="game-meta">{birthdayContent.final.subtitle}</p>
              <div className="private-message">{birthdayContent.final.message}</div>
              <p className="private-message final-promise">{birthdayContent.final.promise}</p>
              <p className="game-meta">6 chapters · 20 blooms · a world of little keepsakes</p>
            </>
          ) : (
            <>
              <Flower kind={id % 3} />
              <div className="eyebrow">Chapter complete</div>
              <h2>A little closer, together.</h2>
              <div className="private-message">{chapter.reward.message}</div>
            </>
          )}
          <div className="game-tools">
            <Button variant="storyOutline" onClick={back}>
              <Map />
              Back to the garden
            </Button>
            {id < 6 && (
              <Button variant="storybook" onClick={() => open((id + 1) as ChapterId)}>
                The next chapter <ArrowRight />
              </Button>
            )}
          </div>
          <div className="game-tools">
            <Button variant="link" onClick={() => setStage("game")}>
              <RotateCcw />
              Revisit this little adventure
            </Button>
          </div>
        </section>
      )}
    </motion.main>
  );
}
function Collection({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
  const [tab, setTab] = useState<"reasons" | "rewards">("reasons");
  const reasons = useGameStore((s) => s.reasons),
    rewards = useGameStore((s) => s.rewards);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="collection-content">
        <DialogTitle className="font-display text-3xl font-medium">
          Your little collection
        </DialogTitle>
        <DialogDescription>Little blooms and keepsakes from your journey.</DialogDescription>
        <div className="collection-tabs">
          <Button
            variant="storyOutline"
            className={tab === "reasons" ? "active" : ""}
            onClick={() => setTab("reasons")}
          >
            <Flower2 />
            Reasons ({reasons.length}/20)
          </Button>
          <Button
            variant="storyOutline"
            className={tab === "rewards" ? "active" : ""}
            onClick={() => setTab("rewards")}
          >
            <Gift />
            Keepsakes ({rewards.length}/6)
          </Button>
        </div>
        {tab === "reasons" ? (
          reasons.length ? (
            <div className="reason-gallery">
              {birthdayContent.reasons
                .filter((r) => reasons.includes(r.id))
                .map((reason) => (
                  <article className="reason-item" key={reason.id}>
                    <small>REASON {reason.id.slice(-2)}</small>
                    <p>{reason.message}</p>
                  </article>
                ))}
            </div>
          ) : (
            <div className="empty-collection">
              <Flower className="mx-auto h-16 w-14" />
              <p>Your little blooms are waiting in Chapter 2.</p>
            </div>
          )
        ) : rewards.length ? (
          <div className="reward-gallery">
            {birthdayContent.chapters
              .filter((c) => rewards.includes(c.reward.id))
              .map((c) => (
                <article className="reward-item" key={c.id}>
                  <Flower kind={c.id % 3} />
                  <h3>{c.reward.name}</h3>
                  <p>{c.reward.message}</p>
                </article>
              ))}
          </div>
        ) : (
          <div className="empty-collection">
            <Gift className="mx-auto h-7 w-7" />
            <p>Your first keepsake waits at the end of Chapter 1.</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
export function BirthdayWorld() {
  const store = useGameStore(),
    [replaying, setReplaying] = useState(false),
    [collection, setCollection] = useState(false),
    [resetDialog, setResetDialog] = useState(false),
    [toast, setToast] = useState(""),
    [music, setMusic] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    let mounted = true;
    async function hydrate() {
      try {
        await useGameStore.persist.rehydrate();
      } catch {
        /* Private browsing or disabled storage: the adventure still works. */
      } finally {
        if (mounted) useGameStore.getState().markHydrated();
      }
    }
    void hydrate();
    if (import.meta.env.DEV) {
      const warnings = validateBirthdayContent(birthdayContent);
      for (const warning of warnings) console.warn(`[Birthday content] ${warning}`);
    }
    return () => {
      mounted = false;
    };
  }, []);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(timer);
  }, [toast]);
  const intro = !store.introSeen || replaying;
  function begin() {
    store.begin();
    store.backToMap();
    setReplaying(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  async function toggleMusic() {
    if (!birthdayContent.audioPath) {
      setToast("Music hasn’t been added to this little world yet.");
      return;
    }
    if (!audio.current) return;
    if (music) {
      audio.current.pause();
      setMusic(false);
    } else {
      try {
        audio.current.volume = 0.3;
        await audio.current.play();
        setMusic(true);
      } catch {
        setToast("This music file could not be played. Your adventure can continue.");
      }
    }
  }
  return (
    <div className="adventure-shell">
      <header className="world-header">
        <div className="world-brand">
          <Flower />
          <span>{birthdayContent.title}</span>
        </div>
        <nav className="header-actions" aria-label="Adventure controls">
          <IconControl
            label={music ? "Mute music" : "Play music"}
            onClick={() => void toggleMusic()}
          >
            {music ? <Volume2 /> : <VolumeX />}
          </IconControl>
          <IconControl label="Your collection" onClick={() => setCollection(true)}>
            <BookOpen />
          </IconControl>
          <IconControl
            label="Replay intro"
            onClick={() => {
              setReplaying(true);
              store.backToMap();
            }}
          >
            <RotateCcw />
          </IconControl>
          <IconControl label="Reset progress" onClick={() => setResetDialog(true)}>
            <Sparkles />
          </IconControl>
        </nav>
      </header>
      {birthdayContent.audioPath && (
        <audio ref={audio} src={birthdayContent.audioPath} loop preload="none" />
      )}
      <AnimatePresence mode="wait">
        {intro ? (
          <Intro key="intro" onBegin={begin} />
        ) : store.currentChapter ? (
          <ChapterExperience key={store.currentChapter} id={store.currentChapter} />
        ) : (
          <motion.div
            key="map"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <AdventureMap
              onLocked={() =>
                setToast("This chapter will bloom when you finish the one before it.")
              }
            />
          </motion.div>
        )}
      </AnimatePresence>
      <Collection open={collection} setOpen={setCollection} />
      <Dialog open={resetDialog} onOpenChange={setResetDialog}>
        <DialogContent className="collection-content">
          <DialogTitle className="font-display text-3xl font-medium">
            Begin a fresh little journey?
          </DialogTitle>
          <DialogDescription>
            Your chapters, twenty blooms, and keepsakes will be reset on this device. Your personal
            messages will not change.
          </DialogDescription>
          <div className="game-tools">
            <Button variant="storyOutline" onClick={() => setResetDialog(false)}>
              Keep my journey
            </Button>
            <Button
              variant="storybook"
              onClick={() => {
                store.reset();
                setResetDialog(false);
                setReplaying(false);
                setToast("A new little adventure awaits.");
              }}
            >
              Yes, reset progress
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      {toast && (
        <div className="toast-message" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
