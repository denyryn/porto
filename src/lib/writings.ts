import { getCollection, type CollectionEntry } from "astro:content";

export type WritingEntry = CollectionEntry<"writings">;

export async function getPublishedWritings(): Promise<WritingEntry[]> {
  const entries = await getCollection("writings", ({ data }) => !data.draft);
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
