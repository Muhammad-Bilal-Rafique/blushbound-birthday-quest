import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowDown,
  Check,
  Lightbulb,
  RotateCcw,
  ArrowRight,
  Mail,
  KeyRound,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { birthdayContent, type ChapterId } from "@/data/birthday-content";
import { useGameStore } from "@/store/game-store";
import { Butterfly, DestinationArt, Flower } from "./artwork";
interface GameProps {
  onDone: () => void;
}
function GameDone({ onDone }: GameProps) {
  return (
    <div className="game-tools">
      <Button variant="storybook" onClick={onDone}>
        A little question <ArrowRight />
      </Button>
    </div>
  );
}
const flowerPoints = [
  [15, 58],
  [32, 25],
  [51, 61],
  [69, 25],
  [85, 58],
];
export function ConnectFlowers({ onDone }: GameProps) {
  const { flowers, sequence } = birthdayContent.flowerPattern;
  const [selected, setSelected] = useState<string[]>([]);
  const [feedback, setFeedback] = useState("");
  const done = selected.length === sequence.length;
  function choose(id: string) {
    if (done || selected.includes(id)) return;
    if (sequence[selected.length] === id) {
      setSelected([...selected, id]);
      setFeedback(
        selected.length + 1 === sequence.length
          ? "A beautiful beginning, in full bloom."
          : "Another little bloom connected.",
      );
    } else setFeedback("Not quite this flower. Your blooms are safe — try another.");
  }
  return (
    <section className="game-section">
      <h2>Connect the flowers</h2>
      <p className="game-meta">
        {selected.length} / {sequence.length} blooms connected
      </p>
      <div className="flower-board">
        <svg viewBox="0 0 560 290" aria-hidden="true">
          {selected.slice(1).map((id, i) => {
            const a = flowerPoints[flowers.findIndex((f) => f.id === selected[i])],
              b = flowerPoints[flowers.findIndex((f) => f.id === id)];
            return a && b ? (
              <line
                key={id}
                x1={(a[0] ?? 0) * 5.6}
                y1={(a[1] ?? 0) * 2.9}
                x2={(b[0] ?? 0) * 5.6}
                y2={(b[1] ?? 0) * 2.9}
                className="pattern-line"
              />
            ) : null;
          })}
        </svg>
        {flowers.map((flower, i) => {
          return (
            <Button
              key={flower.id}
              variant="garden"
              className={`flower-node ${selected.includes(flower.id) ? "selected" : ""} flower-position-${i}`}
              aria-label={`Connect ${flower.label}`}
              aria-pressed={selected.includes(flower.id)}
              onClick={() => choose(flower.id)}
            >
              <Flower kind={i} />
              <span>{flower.label}</span>
            </Button>
          );
        })}
      </div>
      <p className="game-feedback" role="status">
        {feedback}
      </p>
      {done ? (
        <>
          <DestinationArt chapter={1} className="mx-auto h-32 w-44" />
          <GameDone onDone={onDone} />
        </>
      ) : (
        <div className="game-tools">
          <Button
            variant="storyOutline"
            onClick={() => {
              setSelected([]);
              setFeedback("A fresh start.");
            }}
          >
            <RotateCcw />
            Restart
          </Button>
          <Button
            variant="storyOutline"
            onClick={() =>
              setFeedback(
                `Next bloom: ${flowers.find((f) => f.id === sequence[selected.length])?.label ?? "Rose"}`,
              )
            }
          >
            <Lightbulb />A little hint
          </Button>
        </div>
      )}
    </section>
  );
}
export function FindReasons({ onDone }: GameProps) {
  const collected = useGameStore((s) => s.reasons),
    collect = useGameStore((s) => s.collect);
  const [latest, setLatest] = useState<string | null>(null),
    [gallery, setGallery] = useState(false);
  const reduced = useReducedMotion();
  return (
    <section className="game-section">
      <h2>Twenty little blooms</h2>
      <p className="game-meta">{collected.length} / 20 treasures found</p>
      <div className="treasure-garden">
        {birthdayContent.reasons.map((reason, i) => (
          <motion.div
            key={reason.id}
            animate={collected.includes(reason.id) && !reduced ? { scale: [1, 1.13, 1] } : {}}
          >
            <Button
              variant="garden"
              className={`treasure-flower ${collected.includes(reason.id) ? "collected" : ""}`}
              aria-label={`Collect flower ${i + 1}`}
              aria-pressed={collected.includes(reason.id)}
              onClick={() => {
                if (!collected.includes(reason.id)) {
                  collect(reason.id);
                  setLatest(reason.message);
                }
              }}
            >
              <Flower kind={i % 3} />
              <span>{collected.includes(reason.id) ? "✓" : String(i + 1).padStart(2, "0")}</span>
            </Button>
          </motion.div>
        ))}
      </div>
      <div className="reason-reveal" role="status">
        {latest ? (
          <p>{latest}</p>
        ) : (
          <>
            <Sparkles className="h-4 w-4 text-gold" />
            <span>Twenty reasons, waiting to bloom.</span>
          </>
        )}
      </div>
      <div className="game-tools">
        <Button variant="storyOutline" onClick={() => setGallery(!gallery)}>
          {gallery ? "Close the reasons" : "Your little collection"} ({collected.length})
        </Button>
      </div>
      {gallery && (
        <div className="reason-gallery">
          {birthdayContent.reasons
            .filter((r) => collected.includes(r.id))
            .map((reason, i) => (
              <article className="reason-item" key={reason.id}>
                <small>REASON {String(i + 1).padStart(2, "0")}</small>
                <p>{reason.message}</p>
              </article>
            ))}
        </div>
      )}
      {collected.length === 20 && <GameDone onDone={onDone} />}
    </section>
  );
}
function MemorySymbol({ id }: { id: string }) {
  if (id === "butterfly") return <Butterfly />;
  if (id === "letter") return <Mail />;
  if (id === "key") return <KeyRound />;
  return <Flower />;
}
export function MemoryMatch({ onDone }: GameProps) {
  const cards = useRef(
    birthdayContent.memories
      .flatMap((memory) => [
        { ...memory, key: `${memory.id}-1` },
        { ...memory, key: `${memory.id}-2` },
      ])
      .sort((a, b) => a.key.localeCompare(b.key))
      .filter((_, i) => i % 2 === 0)
      .concat(
        birthdayContent.memories.map((memory) => ({ ...memory, key: `${memory.id}-2` })).reverse(),
      ),
  );
  const [flipped, setFlipped] = useState<string[]>([]),
    [matched, setMatched] = useState<string[]>([]),
    [caption, setCaption] = useState(""),
    [moves, setMoves] = useState(0);
  useEffect(() => {
    if (flipped.length !== 2) return;
    const first = cards.current.find((c) => c.key === flipped[0]),
      second = cards.current.find((c) => c.key === flipped[1]);
    if (first?.id === second?.id && first) {
      setMatched((prev) => [...new Set([...prev, first.id])]);
      setCaption(first.caption);
      setFlipped([]);
      return;
    }
    const timer = setTimeout(() => {
      setFlipped([]);
      setCaption("A little more looking, a little closer.");
    }, 850);
    return () => clearTimeout(timer);
  }, [flipped]);
  function flip(key: string, id: string) {
    if (flipped.length >= 2 || flipped.includes(key) || matched.includes(id)) return;
    setFlipped([...flipped, key]);
    if (flipped.length === 1) setMoves(moves + 1);
  }
  return (
    <section className="game-section">
      <h2>Little things, remembered</h2>
      <p className="game-meta">
        {matched.length} / {birthdayContent.memories.length} pairs · {moves} turns
      </p>
      <div className="memory-board">
        {cards.current.map((card) => {
          const revealed = flipped.includes(card.key) || matched.includes(card.id);
          return (
            <Button
              key={card.key}
              variant="garden"
              className={`memory-card ${revealed ? "revealed" : ""} ${matched.includes(card.id) ? "matched" : ""}`}
              aria-label={
                revealed
                  ? `${card.label} ${matched.includes(card.id) ? "matched" : ""}`
                  : `Turn memory card ${card.key}`
              }
              onClick={() => flip(card.key, card.id)}
            >
              {revealed ? (
                <>
                  <MemorySymbol id={card.id} />
                  <span>{card.label}</span>
                </>
              ) : (
                <>
                  <Flower kind={1} />
                  <span>A little memory</span>
                </>
              )}
            </Button>
          );
        })}
      </div>
      <div className="memory-caption" role="status">
        {caption}
      </div>
      {matched.length === birthdayContent.memories.length ? (
        <GameDone onDone={onDone} />
      ) : (
        <div className="game-tools">
          <Button
            variant="storyOutline"
            onClick={() => {
              setFlipped([]);
              setMatched([]);
              setMoves(0);
              setCaption("");
            }}
          >
            <RotateCcw />
            Restart
          </Button>
        </div>
      )}
    </section>
  );
}
export function BirthdayDream({ onDone }: GameProps) {
  const [choices, setChoices] = useState<Record<string, string>>({}),
    [activityIndex, setActivityIndex] = useState(0);
  const activity = birthdayContent.birthdayActivities[activityIndex];
  const selected = activity?.choices.find((choice) => choice.id === choices[activity.id]);
  const done = birthdayContent.birthdayActivities.every((item) => Boolean(choices[item.id]));
  return (
    <section className="game-section">
      <h2>{done ? "A birthday, beautifully imagined" : activity?.title}</h2>
      <p className="game-meta">{Object.keys(choices).length} / 5 little moments</p>
      <div className="activity-dots">
        {birthdayContent.birthdayActivities.map((a, i) => (
          <span key={a.id} className={choices[a.id] ? "done" : ""}>
            {choices[a.id] ? <Check size={12} /> : i + 1}
          </span>
        ))}
      </div>
      <div className="birthday-scene">
        {choices["flowers"] && <Flower kind={choices["flowers"] === "peonies" ? 1 : 2} />}
        <DestinationArt chapter={4} />
        {choices["ending"] && <Butterfly className="h-12 w-14" />}
      </div>
      {done ? (
        <>
          <div className="choice-summary">
            {birthdayContent.birthdayActivities.map((a) => (
              <span key={a.id}>{a.choices.find((c) => c.id === choices[a.id])?.text}</span>
            ))}
          </div>
          <p className="game-feedback">{selected?.message}</p>
          <GameDone onDone={onDone} />
          <div className="game-tools">
            <Button
              variant="storyOutline"
              onClick={() => {
                setChoices({});
                setActivityIndex(0);
              }}
            >
              <RotateCcw />
              Imagine it again
            </Button>
          </div>
        </>
      ) : (
        <>
          <div className="activity-choices">
            {activity?.choices.map((choice) => (
              <Button
                key={choice.id}
                variant="garden"
                className={`activity-choice ${selected?.id === choice.id ? "chosen" : ""}`}
                onClick={() => setChoices({ ...choices, [activity.id]: choice.id })}
              >
                {selected?.id === choice.id && <Check />}
                {choice.text}
              </Button>
            ))}
          </div>
          <p className="game-feedback" role="status">
            {selected?.message}
          </p>
          <div className="game-tools">
            {activityIndex > 0 && (
              <Button variant="storyOutline" onClick={() => setActivityIndex(activityIndex - 1)}>
                Previous moment
              </Button>
            )}
            <Button
              variant="storybook"
              disabled={!selected}
              onClick={() => setActivityIndex(Math.min(activityIndex + 1, 4))}
            >
              Next little moment <ArrowRight />
            </Button>
          </div>
        </>
      )}
    </section>
  );
}
export function FutureMilestones({ onDone }: GameProps) {
  const correct = birthdayContent.milestones.map((m) => m.id);
  const [order, setOrder] = useState([...correct].reverse()),
    [feedback, setFeedback] = useState(""),
    [done, setDone] = useState(false);
  function move(index: number, delta: number) {
    const target = index + delta;
    if (target < 0 || target >= order.length) return;
    const next = [...order],
      a = next[index],
      b = next[target];
    if (a === undefined || b === undefined) return;
    next[index] = b;
    next[target] = a;
    setOrder(next);
    setFeedback("");
  }
  function check() {
    if (order.every((id, i) => id === correct[i])) {
      setDone(true);
      setFeedback("Every tomorrow, in its own time.");
    } else setFeedback("A few tomorrows are out of place. You can keep arranging.");
  }
  return (
    <section className="game-section">
      <h2>All the tomorrows</h2>
      <p className="game-meta">Five milestones, one beautiful path</p>
      <div className="milestone-list">
        {order.map((id, i) => (
          <div className="milestone" key={id}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            <p>{birthdayContent.milestones.find((m) => m.id === id)?.text}</p>
            <div className="milestone-actions">
              <Button
                variant="storyIcon"
                size="icon"
                aria-label={`Move milestone ${id} up`}
                disabled={done || i === 0}
                onClick={() => move(i, -1)}
              >
                <ArrowUp />
              </Button>
              <Button
                variant="storyIcon"
                size="icon"
                aria-label={`Move milestone ${id} down`}
                disabled={done || i === order.length - 1}
                onClick={() => move(i, 1)}
              >
                <ArrowDown />
              </Button>
            </div>
          </div>
        ))}
      </div>
      <p className="game-feedback" role="status">
        {feedback}
      </p>
      {done ? (
        <GameDone onDone={onDone} />
      ) : (
        <div className="game-tools">
          <Button
            variant="storyOutline"
            onClick={() =>
              setFeedback(`The first tomorrow: ${birthdayContent.milestones[0]?.text}`)
            }
          >
            <Lightbulb />A little hint
          </Button>
          <Button variant="storybook" onClick={check}>
            Check our path <Check />
          </Button>
        </div>
      )}
    </section>
  );
}
export function FinalArrangement({ onDone }: GameProps) {
  const rewards = useGameStore((s) => s.rewards);
  const elements = birthdayContent.chapters.filter(
    (c) => c.id < 6 && rewards.includes(c.reward.id),
  );
  const [placed, setPlaced] = useState<string[]>([]);
  const done = placed.length === 5;
  return (
    <section className="game-section">
      <h2>One last bouquet</h2>
      <p className="game-meta">{placed.length} / 5 keepsakes woven together</p>
      <div className={`bouquet-stage ${done ? "complete" : ""}`}>
        <DestinationArt chapter={6} />
        <div className="bouquet-flowers">
          {placed.map((id, i) => (
            <motion.div key={id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Flower kind={i} />
            </motion.div>
          ))}
        </div>
      </div>
      <div className="reward-elements">
        {elements.map((c) => (
          <Button
            variant="storyOutline"
            key={c.reward.id}
            disabled={placed.includes(c.reward.id)}
            onClick={() => setPlaced([...new Set([...placed, c.reward.id])])}
          >
            {placed.includes(c.reward.id) ? <Check /> : <Sparkles />}
            {c.reward.name}
          </Button>
        ))}
      </div>
      <p className="game-feedback" role="status">
        {done ? "Every little chapter, gathered into one." : ""}
      </p>
      {done && <GameDone onDone={onDone} />}
    </section>
  );
}
export function ChapterGame({ id, onDone }: { id: ChapterId; onDone: () => void }) {
  switch (id) {
    case 1:
      return <ConnectFlowers onDone={onDone} />;
    case 2:
      return <FindReasons onDone={onDone} />;
    case 3:
      return <MemoryMatch onDone={onDone} />;
    case 4:
      return <BirthdayDream onDone={onDone} />;
    case 5:
      return <FutureMilestones onDone={onDone} />;
    case 6:
      return <FinalArrangement onDone={onDone} />;
  }
}
