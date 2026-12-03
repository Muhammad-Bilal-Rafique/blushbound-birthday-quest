/** PERSONALIZE YOUR WORLD HERE.
 * Personal content based on Bilal's own words.
 * Keep IDs unchanged.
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

const makeQuestion = (text: string, options: FourOptions, correctOptionId: string): Question => ({
  text,
  options,
  correctOptionId,
  correctFeedback: "Hehehehehe Good job baby! You know me so well.",
  incorrectFeedback: "Gande bache kya! You know me better than that. Try again.",
});

export const birthdayContent = {
  title: "A Little World of Us",
  subtitle: "A little journey, made just for you.",
  birthdayAge: 20,
  recipientName: "Maria",
  nickname: "Begum",
  insideJoke: "We both are greedy for love hehehe.",
  audioPath: "/Tu%20Jo%20Mileya%28KoshalWorld.Com%29.mp3",

  chapters: [
    {
      id: 1,
      title: "The Beginning",
      subtitle: "Where everything started.",
      introduction:
        "Every beautiful journey has a beginning. Ours started in Valorant, where we first met as friends. Little did I know that someone I met in a game would become so important to my life.",
      story: [
        "We first met in Valorant. At first, we were just friends. But slowly, over the next few days, I started liking you more and more. Eventually, I proposed to you, and we got into a relationship. It's been three months since then.",

        "I liked everything about you. You were so nice, honest and loyal. You seemed like someone I could trust with my life. Talking to you always made me feel special and happy.",

        "When I proposed to you, you told me that you wanted to be with me, but you weren't sure about entering a relationship. You needed some time because you were confused. After some time, just an hour later, you accepted my proposal, and that's when our journey together began.",

        "There isn't just one moment that I remember as special. Every moment and every day with you is special to me. It's not about one particular memory. Every single day I spend with you means something to me.",

        "Your love and the way you love me always make me happy. Just looking at you makes me smile. Whenever you go out, you wear a Abayah and cover yourself fully, and that makes me even happier. You are always in a lovely mood. You have never shouted at me or gotten angry with me. Your love keeps growing instead of fading, and that's one of the biggest things I love about you.",

        "You are beautiful, loving, loyal, pure, honest and innocent. You are everything to me. Whenever you aren't around, I feel sad, but whenever you are with me, I'm so happy. You are my life, and I love you so, so, so much.",
      ],
      question: makeQuestion(
        "Where did we first meet?",
        [
          { id: "a", text: "In Valorant" },
          { id: "b", text: "At a family gathering" },
          { id: "c", text: "At school" },
          { id: "d", text: "On a video call" },
        ],
        "a",
      ),
      reward: {
        id: "first-bloom",
        name: "The first bloom",
        message:
          "Maria, I love you so much, and I'll always be with you. I'll do my best to make you happy every single day. I want to keep loving you, caring for you and making you smile.",
      },
    },
    {
      id: 2,
      title: "Twenty Reasons",
      subtitle: "Twenty little reasons.",
      introduction:
        "I could give you hundreds of reasons why I love you. But here are twenty things that make you so special to me.",
      story: [
        "I don't think twenty reasons are enough to describe everything I love about you. There is so much more, but these are some of the things that make you my Maria.",
      ],
      question: makeQuestion(
        "How many little reasons are waiting in this chapter?",
        [
          { id: "a", text: "Five" },
          { id: "b", text: "Ten" },
          { id: "c", text: "Twenty" },
          { id: "d", text: "One hundred" },
        ],
        "c",
      ),
      reward: {
        id: "garden-rose",
        name: "A garden rose",
        message:
          "Hehehe, twenty reasons and still not enough! I could keep writing reasons because there is so much about you that I love.",
      },
    },
    {
      id: 3,
      title: "Our Little World",
      subtitle: "A collection of little memories.",
      introduction:
        "Our memories are not limited to four pictures or four special moments. There are so many of them that I cannot even choose just four.",
      story: [
        "One memory I will always remember is proposing to you. I was on my knees, holding flowers and proposing to you over a video call.",

        "But honestly, it's not just that one memory. Every single moment with you is super, super fantastic. Every day, every conversation and every little moment is special to me.",

        "We have also had difficult times. We have had disagreements and misunderstandings, but we always tried to listen to each other and understand one another. We never wanted a fight to ruin our day. If we had a misunderstanding, we tried to solve it instead of carrying it forward. We always wanted to sleep with happiness on our faces.",
      ],
      question: makeQuestion(
        "What was I doing when I proposed to you?",
        [
          { id: "a", text: "Holding flowers on one knee over a video call" },
          { id: "b", text: "Walking with you in a garden" },
          { id: "c", text: "Meeting both of our families" },
          { id: "d", text: "Playing a match of Valorant" },
        ],
        "a",
      ),
      reward: {
        id: "memory-ribbon",
        name: "A memory ribbon",
        message:
          "I wish I could put every memory of ours into this little world. There are too many, and every single one means something to me.",
      },
    },
    {
      id: 4,
      title: "Birthday Dream",
      subtitle: "A day imagined together.",
      introduction:
        "If I were with you on your birthday, I already know how I would want to celebrate it. I would want to make your day as special and beautiful as possible.",
      story: [
        "First, I would decorate the room beautifully for you. I would bring your favourite flowers and chocolates.",

        "I would get ready for you, wear my best clothes and celebrate your birthday with both our families. Your parents, cousins, brothers and sisters, my parents and my family, everyone together.",

        "We would have a big meal together, with both families enjoying the day. And after all that, you and I would go out for a really long drive.",

        "I would also give you so many gifts: abayas, niqabs, necklaces, rings, clothes, shoes and anything else I could get for you. I would want to give you as much as I could.",
      ],
      question: makeQuestion(
        "What would we share with both of our families on your birthday?",
        [
          { id: "a", text: "A long drive" },
          { id: "b", text: "A big meal" },
          { id: "c", text: "A video call" },
          { id: "d", text: "A flower garden" },
        ],
        "b",
      ),
      reward: {
        id: "birthday-candle",
        name: "A birthday candle",
        message:
          "I wish I could celebrate your birthday beside you, decorate everything for you and see your beautiful smile in person. I would make the whole day about you.",
      },
    },
    {
      id: 5,
      title: "Our Tomorrow",
      subtitle: "All the tomorrows waiting for us.",
      introduction:
        "When I think about our future, I don't think about a fancy life. I think about a simple and happy life with you.",
      story: [
        "I want us to get married and make both our families happy. I want us to have a good family together.",

        "I imagine us living in our own small or medium-sized house. Not an extremely fancy life and not a life of hardship. Just a simple, comfortable life where we have each other.",

        "I want our home to be full of love. I don't need everything to be perfect or luxurious. Having you beside me and building a happy family together is what matters to me.",
      ],
      question: makeQuestion(
        "What kind of life do I hope we build together?",
        [
          { id: "a", text: "A fancy life with everything perfect" },
          { id: "b", text: "A life focused on traveling" },
          { id: "c", text: "A life where we never disagree" },
          { id: "d", text: "A simple, comfortable life full of love" },
        ],
        "d",
      ),
      reward: {
        id: "golden-key",
        name: "A golden key",
        message:
          "I hope one day we get to build that little home together. A simple life, a happy family and so much love between us.",
      },
    },
    {
      id: 6,
      title: "Forever",
      subtitle: "One last chapter.",
      introduction:
        "And here we are, at the last chapter of this little adventure. But our story is not ending here.",
      story: [
        "Maria, you are everything to me. You are so honest, so loyal, so innocent and so pure. You have no dirt in your heart. You are as pure as the sky, even purer than the sky, and you shine more than the moon.",

        "You pray, you love people and you forgive people. You are always there for me. When I am sad or upset, you pray for me. You make me happy and help me with everything.",

        "I know our relationship hasn't always been smooth. We have had difficult times, disagreements and misunderstandings. Sometimes we couldn't understand each other, and sometimes our advice wasn't the best. But we listened, tried to understand and worked things out. We never wanted to let our fights last longer than they needed to.",

        "I love you so much. I want to marry you, make our families happy and build a beautiful family together. I want a simple life with you, a life filled with love.",

        "You are my life, Begum. I don't need a perfect world. I just want my world to have you in it.",
      ],
      question: makeQuestion(
        "What do I want my world to have in it?",
        [
          { id: "a", text: "A perfect life" },
          { id: "b", text: "You, Maria" },
          { id: "c", text: "A fancy home" },
          { id: "d", text: "No difficult days" },
        ],
        "b",
      ),
      reward: {
        id: "forever-bouquet",
        name: "The forever bouquet",
        message:
          "This is not the end of our story. I hope we get to write so many more chapters together. I love you, Maria. So, so, so much.",
      },
    },
  ] satisfies Chapter[],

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

  reasons: [
    { id: "reason-01", message: "I love how honest you are." },
    { id: "reason-02", message: "I love how loyal you are." },
    { id: "reason-03", message: "I love your innocence." },
    { id: "reason-04", message: "I love how pure your heart is." },
    { id: "reason-05", message: "I love your beautiful personality." },
    { id: "reason-06", message: "I love the way you love me." },
    { id: "reason-07", message: "I love how you always make me smile." },
    { id: "reason-08", message: "I love how special you make me feel." },
    { id: "reason-09", message: "I love how you pray for me when I'm sad." },
    { id: "reason-10", message: "I love how you support me." },
    { id: "reason-11", message: "I love your kindness towards everybody." },
    { id: "reason-12", message: "I love how easily you forgive people." },
    { id: "reason-13", message: "I love your devotion to your prayers." },
    { id: "reason-14", message: "I love how you never let your love fade." },
    { id: "reason-15", message: "I love how you listen to me." },
    { id: "reason-16", message: "I love how we solve our misunderstandings together." },
    { id: "reason-17", message: "I love seeing you happy." },
    { id: "reason-18", message: "I love how I can trust you with my life." },
    { id: "reason-19", message: "I love how you make even ordinary days special." },
    { id: "reason-20", message: "I love you because you are simply Maria, my Maria." },
  ],

  memories: [
    {
      id: "rose",
      label: "The Proposal",
      caption:
        "Me on my knees, holding flowers and proposing to you over a video call. One of the memories I will always cherish.",
    },
    {
      id: "butterfly",
      label: "Every Day",
      caption:
        "I cannot choose just one special day. Every moment and every day with you is special to me.",
    },
    {
      id: "letter",
      label: "Understanding",
      caption:
        "Even when we had disagreements, we listened to each other, tried to understand and solved our misunderstandings.",
    },
    {
      id: "key",
      label: "Your Support",
      caption:
        "You pray for me when I am sad or upset, stand beside me and always find ways to make me happy.",
    },
  ],

  birthdayActivities: [
    {
      id: "morning",
      title: "A morning surprise",
      choices: [
        {
          id: "breakfast",
          text: "A beautifully decorated room",
          message:
            "I would decorate the room so beautifully for you. I want you to wake up and feel how special your birthday is.",
        },
        {
          id: "letter",
          text: "Your favourite chocolates",
          message:
            "I would bring you your favourite chocolates because I want to see that beautiful smile.",
        },
        {
          id: "gift",
          text: "A surprise waiting for you",
          message:
            "I would prepare a lovely surprise for you and make sure your birthday starts beautifully.",
        },
      ],
    },
    {
      id: "flowers",
      title: "A bouquet of flowers",
      choices: [
        {
          id: "roses",
          text: "Your favourite flowers",
          message: "I would bring you your favourite flowers. You deserve a beautiful bouquet.",
        },
        {
          id: "peonies",
          text: "Flowers and chocolates",
          message:
            "Flowers and your favourite chocolates. I would bring both because one surprise isn't enough.",
        },
        {
          id: "tulips",
          text: "A beautiful flower surprise",
          message: "I would choose a beautiful bouquet just for you and give it to you myself.",
        },
      ],
    },
    {
      id: "cake",
      title: "A birthday cake",
      choices: [
        {
          id: "strawberry",
          text: "A birthday celebration together",
          message: "I would celebrate your birthday with you and make sure we enjoy every moment.",
        },
        {
          id: "vanilla",
          text: "A big family meal",
          message:
            "Both our families would sit together, enjoy a big meal and celebrate your birthday.",
        },
        {
          id: "chocolate",
          text: "A celebration with everyone",
          message:
            "Your parents, cousins, brothers and sisters, my parents and my family. Everyone together, celebrating you.",
        },
      ],
    },
    {
      id: "celebration",
      title: "A little celebration",
      choices: [
        {
          id: "garden",
          text: "A long drive together",
          message:
            "You and I would go on a really long drive, spend time together and enjoy the day.",
        },
        {
          id: "candles",
          text: "A special family celebration",
          message: "I would love to celebrate your birthday with both our families together.",
        },
        {
          id: "tea",
          text: "A big meal with our families",
          message: "A big meal, lots of happiness and both our families enjoying the day together.",
        },
      ],
    },
    {
      id: "ending",
      title: "One last surprise",
      choices: [
        {
          id: "stars",
          text: "A beautiful abaya and niqab",
          message:
            "I would give you beautiful abayas and niqabs. I would love to see you wearing the things you like.",
        },
        {
          id: "music",
          text: "A necklace and a ring",
          message: "I would bring you a necklace, a ring and as many beautiful things as I could.",
        },
        {
          id: "keepsake",
          text: "Clothes and shoes",
          message:
            "I would give you clothes, shoes and all those little gifts I would love to buy for you.",
        },
      ],
    },
  ],

  milestones: [
    {
      id: "one",
      text: "Getting married and beginning our life together.",
    },
    {
      id: "two",
      text: "Making both our families happy and proud.",
    },
    {
      id: "three",
      text: "Building a happy family together.",
    },
    {
      id: "four",
      text: "Having our own small or medium-sized home.",
    },
    {
      id: "five",
      text: "Living a simple, peaceful life filled with love, happiness and each other.",
    },
  ],

  final: {
    title: "Happy 20th Birthday",
    subtitle: "The end of this adventure. The beginning of so much more.",
    message:
      "Happy 20th birthday, my Maria, my Begum. I love you so, so, so much. You are my life, my happiness and someone I trust with everything. You make me happy, you pray for me, you support me and you love me. I cannot explain how much you mean to me. I wish I could be beside you today, decorate everything for you, bring you your favourite flowers and chocolates and celebrate with you. I hope you have the most beautiful birthday. I love you so much, Begum.",
    promise:
      "I want us to get married, make our families happy and build our own little world together. A simple home, a happy family and a life where we have so much love for each other. I want us to keep understanding each other, listening to each other and making each other happy. I love you, Maria. ❤️",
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
