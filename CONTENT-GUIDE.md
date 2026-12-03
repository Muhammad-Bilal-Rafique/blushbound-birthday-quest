# Personalizing A Little World of Us

## Your one content file

Open **`src/data/birthday-content.ts`** in Lovable's code view. Everything private lives there. Search for `[ADD` to find unfinished content. Replace the words **inside the quotes**, including the brackets. Do not edit React components.

This app deliberately ships with private placeholders. No memories, relationship details, nicknames, or promises have been invented. It is playable before personalization: the sample correct answer is **A** in every chapter.

## Stories and introductions

Each item in `chapters` has `title`, `subtitle`, `introduction`, and `story`. Replace the introduction and the quoted paragraphs in `story`. Add a paragraph by adding another quoted string separated by a comma. Keep each chapter's number and reward ID unchanged.

```ts
story: [
  'Your first paragraph.',
  'Your next paragraph.',
],
```

## Twenty reasons

The `reasons` array contains exactly **20** entries. Replace every `message`; do not remove entries or change the `reason-01` through `reason-20` IDs. Each flower reveals one message, and all collected reasons appear in the collection.

## Memories, nicknames, and inside jokes

Replace the `nickname`, `insideJoke`, and `recipientName` placeholders if you want to use them in your own text (they are optional and not automatically displayed). In `memories`, replace each `caption`. The four illustration IDs (`rose`, `butterfly`, `letter`, `key`) create the matching pairs. No photographs are required. The story paragraphs in Chapter 3 are a good place for a longer memory.

## Questions: exactly four options

Each chapter has its own `question: question()` configuration. The helper provides four default options. To personalize a question, replace `question: question()` for that chapter with an object like this:

```ts
question: {
  text: '[ADD YOUR QUESTION HERE]',
  options: [
    { id: 'a', text: '[ADD OPTION A HERE]' },
    { id: 'b', text: '[ADD OPTION B HERE]' },
    { id: 'c', text: '[ADD OPTION C HERE]' },
    { id: 'd', text: '[ADD OPTION D HERE]' },
  ],
  correctOptionId: 'b',
  correctFeedback: '[ADD YOUR CORRECT ANSWER MESSAGE HERE]',
  incorrectFeedback: '[ADD YOUR GENTLE RETRY MESSAGE HERE]',
},
```

Always keep **four unique options**. `correctOptionId` must match one of their IDs. Wrong answers allow unlimited retries. Editing the helper changes only the default questions; an explicit object affects only its chapter.

## Rewards

Edit each chapter's `reward.name` and `reward.message`. Keep `reward.id` unchanged so saved keepsakes remain consistent. Reward messages are revealed after the correct answer and are also kept in the collection. The final arrangement uses the five previous rewards.

## Flower pattern

The `flowerPattern.flowers` labels name the Chapter 1 flowers. `sequence` contains their IDs in winning order. Keep the five flowers and a sequence containing every flower once. The hint reveals the next flower in your configured order.

## Birthday choices

In `birthdayActivities`, edit each activity's `title`, choice `text`, and private `message`. There must be five activities. Keep activity and choice IDs stable. Every choice is valid; this chapter imagines a day rather than judging preferences.

## Future milestones

Replace the five texts in `milestones` with your actual milestones. Their array order is the correct order. The game begins with the order reversed. Use only milestones and promises you genuinely want to include.

## The ending

Edit `final.title`, `final.subtitle`, `final.message`, and `final.promise`. Long messages and multiple paragraphs are supported. For multiline content, use a backtick string or `\n` between paragraphs. If your text contains an apostrophe inside single quotes, escape it (`\'`) or use double quotes.

## Optional music

Set `audioPath` to a valid audio URL or an audio file you upload and serve through the project. Leave it empty for a silent experience. Music plays only after pressing the music control; it is never forced on the recipient. No song is included.

## Preview and check

The Lovable preview opens the adventure at `/`. Begin the adventure and play each chapter. The default question answer is A; change it when you personalize. Development checks warn about unfinished placeholders and malformed configurations in the browser console.

Use **Reset progress** in the top-right controls to start again (confirmation is required). Progress is saved only in that browser on that device. Clearing site data clears progress. It does not sync across devices. Completed chapters can be revisited without duplicating rewards.

## Gifting and publishing

1. Replace every private placeholder you intend to display.
2. Play the full experience on your phone and verify your answers.
3. Reset your preview progress.
4. Use **Publish** in Lovable and send the published link to the recipient.

**Privacy:** there is no login or access restriction. Content is included in the site's downloadable client code. Anyone with the published link can view it, and technically inspect all messages and answers before unlocking. Only publish content you are comfortable sharing through a link; for access protection, a separate authentication design would be needed. No backend is included in this project.

## Main files

- `src/data/birthday-content.ts` — the only personalized content and game configuration.
- `src/components/adventure/world.tsx` — opening, map, chapters, questions, rewards, collection, controls.
- `src/components/adventure/games.tsx` — all six mini-games.
- `src/components/adventure/artwork.tsx` — original garden artwork.
- `src/store/game-store.ts` — progression and device-local saving.
- `src/styles.css` — the blush-pink storybook design.

The live preview runs automatically. To run the exported source locally, install dependencies with `bun install`, then start it with `bun run dev`. Publish from Lovable for the hosted site.
