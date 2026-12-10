import { createFileRoute } from "@tanstack/react-router";
import { lazyWithRetry } from "@/lib/lazy-with-retry";
import { AppShell } from "@/components/app-shell";

const Entry = lazyWithRetry(() => import("@/apps/cms/entry"));

export const Route = createFileRoute("/cms/$")({
  head: () => ({
    meta: [
      { title: "Nempo.id CMS" },
      { name: "description", content: "Nempo.id CMS — bagian dari Nempo.id Creative Company." },
      { property: "og:title", content: "Nempo.id CMS" },
      { property: "og:description", content: "Nempo.id CMS — bagian dari Nempo.id Creative Company." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: () => <AppShell app={Entry} />,
});
