/** PERSONALIZE YOUR WORLD HERE. This is the only source of personal content.
 * Replace bracketed text; keep IDs unchanged. See CONTENT-GUIDE.md.
 * Default questions use option A so the unpersonalized adventure is playable.
 */
export type ChapterId = 1 | 2 | 3 | 4 | 5 | 6;
export type FourOptions = [Option, Option, Option, Option];
export interface Option {
  id: string;
  text: string;
}
export interface Question {
  text: string;
  options: FourOptions;
  correctOptionId: string;
  correctFeedback: string;
  incorrectFeedback: string;
}
export interface Chapter {
  id: ChapterId;
  title: string;
  subtitle: string;
  introduction: string;
  story: string[];
  question: Question;
  reward: { id: string; name: string; message: string };
}
const question = (): Question => ({
  text: "[ADD YOUR QUESTION HERE]",
  options: [
    { id: "a", text: "[ADD OPTION A HERE]" },
    { id: "b", text: "[ADD OPTION B HERE]" },
    { id: "c", text: "[ADD OPTION C HERE]" },
    { id: "d", text: "[ADD OPTION D HERE]" },
  ],
  correctOptionId: "a", // Change to the ID of the correct option: a, b, c, or d.
  correctFeedback: "[ADD YOUR CORRECT ANSWER MESSAGE HERE]",
  incorrectFeedback: "[ADD YOUR GENTLE RETRY MESSAGE HERE]",
});
export const birthdayContent = {
  title: "A Little World of Us",
  subtitle: "A little journey, made just for you.",
  birthdayAge: 20,
  recipientName: "[ADD RECIPIENT NAME HERE]",
  nickname: "[ADD YOUR NICKNAME HERE]",
  insideJoke: "[ADD YOUR INSIDE JOKE HERE]",
  // Optional audio URL (or /music/your-file.mp3). Empty means no music; never autoplays.
  audioPath: "",
  chapters: [
    {
      id: 1,
      title: "The Beginning",
      subtitle: "Where everything changed.",
      introduction: "[ADD YOUR CHAPTER 1 INTRODUCTION HERE]",
      story: ["[ADD YOUR STORY HERE]"],
      question: question(),
      reward: {
        id: "first-bloom",
        name: "The first bloom",
        message: "[ADD YOUR PRIVATE REWARD MESSAGE HERE]",
      },
    },
    {
      id: 2,
      title: "Twenty Reasons",
      subtitle: "Twenty little reasons.",
      introduction: "[ADD YOUR CHAPTER 2 INTRODUCTION HERE]",
      story: ["[ADD YOUR STORY HERE]"],
      question: question(),
      reward: {
        id: "garden-rose",
        name: "A garden rose",
        message: "[ADD YOUR PRIVATE REWARD MESSAGE HERE]",
      },
    },
    {
      id: 3,
      title: "Our Little World",
      subtitle: "A collection of little memories.",
      introduction: "[ADD YOUR CHAPTER 3 INTRODUCTION HERE]",
      story: ["[ADD YOUR MEMORY HERE]"],
      question: question(),
      reward: {
        id: "memory-ribbon",
        name: "A memory ribbon",
        message: "[ADD YOUR PRIVATE REWARD MESSAGE HERE]",
      },
    },
    {
      id: 4,
      title: "Birthday Dream",
      subtitle: "A day imagined together.",
      introduction: "[ADD YOUR CHAPTER 4 INTRODUCTION HERE]",
      story: ["[ADD YOUR STORY HERE]"],
      question: question(),
      reward: {
        id: "birthday-candle",
        name: "A birthday candle",
        message: "[ADD YOUR PRIVATE REWARD MESSAGE HERE]",
      },
    },
    {
      id: 5,
      title: "Our Tomorrow",
      subtitle: "All the tomorrows waiting for us.",
      introduction: "[ADD YOUR CHAPTER 5 INTRODUCTION HERE]",
      story: ["[ADD YOUR STORY HERE]"],
      question: question(),
      reward: {
        id: "golden-key",
        name: "A golden key",
        message: "[ADD YOUR PRIVATE REWARD MESSAGE HERE]",
      },
    },
    {
      id: 6,
      title: "Forever",
      subtitle: "One last chapter.",
      introduction: "[ADD YOUR CHAPTER 6 INTRODUCTION HERE]",
      story: ["[ADD YOUR STORY HERE]"],
      question: question(),
      reward: {
        id: "forever-bouquet",
        name: "The forever bouquet",
        message: "[ADD YOUR PRIVATE REWARD MESSAGE HERE]",
      },
    },
  ] satisfies Chapter[],
  // Floral labels and the exact winning order for Chapter 1.
  flowerPattern: {
    flowers: [
      { id: "rose", label: "Rose" },
      { id: "daisy", label: "Daisy" },
      { id: "tulip", label: "Tulip" },
      { id: "peony", label: "Peony" },
      { id: "lily", label: "Lily" },
    ],
    sequence: ["rose", "daisy", "tulip", "peony", "lily"],
  },
  // EXACTLY TWENTY reasons. Replace each message, not its ID.
  reasons: [
    { id: "reason-01", message: "[ADD REASON 01 HERE]" },
    { id: "reason-02", message: "[ADD REASON 02 HERE]" },
    { id: "reason-03", message: "[ADD REASON 03 HERE]" },
    { id: "reason-04", message: "[ADD REASON 04 HERE]" },
    { id: "reason-05", message: "[ADD REASON 05 HERE]" },
    { id: "reason-06", message: "[ADD REASON 06 HERE]" },
    { id: "reason-07", message: "[ADD REASON 07 HERE]" },
    { id: "reason-08", message: "[ADD REASON 08 HERE]" },
    { id: "reason-09", message: "[ADD REASON 09 HERE]" },
    { id: "reason-10", message: "[ADD REASON 10 HERE]" },
    { id: "reason-11", message: "[ADD REASON 11 HERE]" },
    { id: "reason-12", message: "[ADD REASON 12 HERE]" },
    { id: "reason-13", message: "[ADD REASON 13 HERE]" },
    { id: "reason-14", message: "[ADD REASON 14 HERE]" },
    { id: "reason-15", message: "[ADD REASON 15 HERE]" },
    { id: "reason-16", message: "[ADD REASON 16 HERE]" },
    { id: "reason-17", message: "[ADD REASON 17 HERE]" },
    { id: "reason-18", message: "[ADD REASON 18 HERE]" },
    { id: "reason-19", message: "[ADD REASON 19 HERE]" },
    { id: "reason-20", message: "[ADD REASON 20 HERE]" },
  ],
  // Four decorative pairs. Labels identify artwork; captions are your private memories.
  memories: [
    { id: "rose", label: "Rose", caption: "[ADD YOUR MEMORY HERE]" },
    { id: "butterfly", label: "Butterfly", caption: "[ADD YOUR MEMORY HERE]" },
    { id: "letter", label: "Letter", caption: "[ADD YOUR MEMORY HERE]" },
    { id: "key", label: "Key", caption: "[ADD YOUR MEMORY HERE]" },
  ],
  // Five activities. Edit labels, choices, and private messages freely.
  birthdayActivities: [
    {
      id: "morning",
      title: "A morning surprise",
      choices: [
        {
          id: "breakfast",
          text: "Breakfast in the garden",
          message: "[ADD YOUR MORNING MESSAGE HERE]",
        },
        { id: "letter", text: "A handwritten letter", message: "[ADD YOUR MORNING MESSAGE HERE]" },
        { id: "gift", text: "A little wrapped gift", message: "[ADD YOUR MORNING MESSAGE HERE]" },
      ],
    },
    {
      id: "flowers",
      title: "A bouquet of flowers",
      choices: [
        { id: "roses", text: "Blush roses", message: "[ADD YOUR FLOWER MESSAGE HERE]" },
        { id: "peonies", text: "Soft peonies", message: "[ADD YOUR FLOWER MESSAGE HERE]" },
        { id: "tulips", text: "Pink tulips", message: "[ADD YOUR FLOWER MESSAGE HERE]" },
      ],
    },
    {
      id: "cake",
      title: "A birthday cake",
      choices: [
        { id: "strawberry", text: "Strawberry & cream", message: "[ADD YOUR CAKE MESSAGE HERE]" },
        { id: "vanilla", text: "Vanilla & rose", message: "[ADD YOUR CAKE MESSAGE HERE]" },
        { id: "chocolate", text: "Chocolate & berries", message: "[ADD YOUR CAKE MESSAGE HERE]" },
      ],
    },
    {
      id: "celebration",
      title: "A little celebration",
      choices: [
        { id: "garden", text: "A garden picnic", message: "[ADD YOUR CELEBRATION MESSAGE HERE]" },
        {
          id: "candles",
          text: "Dinner by candlelight",
          message: "[ADD YOUR CELEBRATION MESSAGE HERE]",
        },
        {
          id: "tea",
          text: "A beautiful afternoon tea",
          message: "[ADD YOUR CELEBRATION MESSAGE HERE]",
        },
      ],
    },
    {
      id: "ending",
      title: "One last surprise",
      choices: [
        { id: "stars", text: "A lantern-lit walk", message: "[ADD YOUR ENDING MESSAGE HERE]" },
        { id: "music", text: "A favorite song", message: "[ADD YOUR ENDING MESSAGE HERE]" },
        { id: "keepsake", text: "A tiny keepsake", message: "[ADD YOUR ENDING MESSAGE HERE]" },
      ],
    },
  ],
  // Array order is the correct order. Do not invent promises: fill in your own milestones.
  milestones: [
    { id: "one", text: "[ADD YOUR FIRST MILESTONE HERE]" },
    { id: "two", text: "[ADD YOUR SECOND MILESTONE HERE]" },
    { id: "three", text: "[ADD YOUR THIRD MILESTONE HERE]" },
    { id: "four", text: "[ADD YOUR FOURTH MILESTONE HERE]" },
    { id: "five", text: "[ADD YOUR FIFTH MILESTONE HERE]" },
  ],
  final: {
    title: "Happy 20th Birthday",
    subtitle: "The end of this adventure. The beginning of so much more.",
    message: "[ADD YOUR PRIVATE FINAL MESSAGE HERE]",
    promise: "[ADD YOUR FINAL PROMISE HERE]",
  },
};
export function getChapter(id: ChapterId): Chapter {
  const chapter = birthdayContent.chapters.find((item) => item.id === id);
  if (!chapter) throw new Error(`Missing chapter ${id}`);
  return chapter;
}
/** Safe, readable configuration checks. Called only in development, not on every render. */
export function validateBirthdayContent(content: typeof birthdayContent): string[] {
  const warnings: string[] = [];
  if (content.chapters.length !== 6) warnings.push("The adventure needs exactly six chapters.");
  for (const chapter of content.chapters) {
    if (!chapter.question?.text) {
      warnings.push(`Chapter ${chapter.id}: missing question.`);
      continue;
    }
    if (chapter.question.options.length !== 4)
      warnings.push(`Chapter ${chapter.id}: each question needs exactly four options.`);
    if (!chapter.question.options.some((option) => option.id === chapter.question.correctOptionId))
      warnings.push(`Chapter ${chapter.id}: invalid correctOptionId.`);
    if (new Set(chapter.question.options.map((option) => option.id)).size !== 4)
      warnings.push(`Chapter ${chapter.id}: option IDs must be unique.`);
  }
  if (
    content.reasons.length !== 20 ||
    new Set(content.reasons.map((reason) => reason.id)).size !== 20
  )
    warnings.push("Exactly twenty unique reasons are required.");
  if (content.birthdayActivities.length !== 5)
    warnings.push("Chapter 4 needs five birthday activities.");
  if (
    content.flowerPattern.sequence.some(
      (id) => !content.flowerPattern.flowers.some((flower) => flower.id === id),
    )
  )
    warnings.push("Flower sequence contains an unknown flower.");
  if (/\[ADD /u.test(JSON.stringify(content)))
    warnings.push(
      "Personal placeholders remain. Replace them in src/data/birthday-content.ts before gifting.",
    );
  return warnings;
}
