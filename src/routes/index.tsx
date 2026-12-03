import { createFileRoute } from "@tanstack/react-router";
import { BirthdayWorld } from "@/components/adventure/world";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A Little World of Us — A 20th Birthday Adventure" },
      {
        name: "description",
        content:
          "A dreamy storybook garden, six little adventures, twenty reasons, and a birthday journey made just for you.",
      },
      { property: "og:title", content: "A Little World of Us — A Birthday Adventure" },
      {
        property: "og:description",
        content:
          "Step into a blush-pink garden and discover six chapters of a very special twentieth birthday.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BirthdayWorld,
});
