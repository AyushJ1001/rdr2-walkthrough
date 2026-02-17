import { getCollection, type CollectionEntry } from "astro:content";

type GuideEntry = CollectionEntry<"guideDocs"> | CollectionEntry<"guideRoot">;

export interface GuidePage {
  entry: GuideEntry;
  routePath: string;
  title: string;
  sourcePath: string;
}

function toTitleCase(value: string): string {
  return value
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (match) => match.toUpperCase());
}

function titleFromRoutePath(routePath: string): string {
  const filename = routePath.split("/").at(-1) ?? routePath;
  const withoutExt = filename.replace(/\.md$/i, "");
  return toTitleCase(withoutExt);
}

function mapEntryToPage(entry: GuideEntry): GuidePage {
  if (entry.collection === "guideRoot") {
    const routePath = `${entry.id}.md`;
    return {
      entry,
      routePath,
      sourcePath: "README.md",
      title: entry.data.title ?? titleFromRoutePath(routePath),
    };
  }

  const routePath = `docs/${entry.id}.md`;
  return {
    entry,
    routePath,
    sourcePath: `docs/${entry.id}.md`,
    title: entry.data.title ?? titleFromRoutePath(routePath),
  };
}

export async function getGuidePages(): Promise<GuidePage[]> {
  const [rootEntries, docEntries] = await Promise.all([
    getCollection("guideRoot"),
    getCollection("guideDocs"),
  ]);

  const allPages = [...rootEntries, ...docEntries].map(mapEntryToPage);

  return allPages.sort((a, b) => {
    if (a.routePath === "README.md") return -1;
    if (b.routePath === "README.md") return 1;
    return a.routePath.localeCompare(b.routePath, undefined, { numeric: true });
  });
}
