import { Catalog } from "@/features/bestiary/Catalog";
import { characters } from "@/features/bestiary/characters";

export default function HomePage() {
  return <Catalog characters={characters} />;
}
