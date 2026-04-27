import { notFound } from "next/navigation";
import IdeaBoard from "@/app/components/IdeaBoard";
import type { IdeaPageProps } from "@/lib/types/pages";
import { getDiscoverIdeaBySlug } from "@/lib/mock/discover";

export default async function IdeaPage({ params }: IdeaPageProps) {
  const { slug } = await params;
  const idea = getDiscoverIdeaBySlug(slug);

  if (!idea) {
    notFound();
  }

  return <IdeaBoard idea={idea} />;
}
