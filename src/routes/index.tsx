import { createFileRoute } from "@tanstack/react-router";
import { RewindPage } from "@/components/rewind/rewind-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "REWIND 2K26 | Narayana Engineering College, Nellore" },
      {
        name: "description",
        content:
          "REWIND 2K26 is a two-day college event celebrating technology, creativity, and entertainment at Narayana Engineering College, Nellore.",
      },
      {
        property: "og:title",
        content: "REWIND 2K26 | Narayana Engineering College, Nellore",
      },
      {
        property: "og:description",
        content:
          "REWIND 2K26 is a two-day college event celebrating technology, creativity, and entertainment at Narayana Engineering College, Nellore.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RewindPage,
});
