import records from "./characters.json";

export type Character = {
  slug: string;
  name: string;
  number: string;
  species: string;
  region: string;
  role: string;
  summary: string;
  guardian: string | null;
  available: boolean;
};

export const characters: readonly Character[] = records;
export const findCharacter = (slug: string) => characters.find((character) => character.slug === slug);
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const portraitPath = (slug: string) => `${basePath}/personagens/retratos/${slug}.webp`;
export const artworkPath = (slug: string) => `${basePath}/personagens/arte/${slug}.webp`;
