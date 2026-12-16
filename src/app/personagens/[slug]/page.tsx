import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CharacterPage } from "@/features/bestiary/CharacterPage";
import { characters, findCharacter } from "@/features/bestiary/characters";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return characters.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const character = findCharacter((await params).slug);
  if (!character) notFound();
  return { title: character.name, description: character.summary };
}

export default async function ProfilePage({ params }: PageProps) {
  const character = findCharacter((await params).slug);
  if (!character) notFound();
  return <CharacterPage character={character} />;
}
