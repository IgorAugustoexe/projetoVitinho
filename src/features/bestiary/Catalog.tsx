"use client";

import Link from "next/link";
import styled from "styled-components";
import { Shell, SiteHeader } from "@/shared/components/SiteHeader";
import { Artwork } from "./Artwork";
import { type Character, portraitPath } from "./characters";

const Heading = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  flex-wrap: wrap;
  margin-top: 2.5rem;

  h1 {
    font: italic 900 clamp(2.65rem, 7.7vw, 6.125rem) / 1.03 var(--display);
    letter-spacing: -0.052em;
  }

  p {
    color: var(--cyan);
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  @media (max-width: 640px) {
    margin-top: 1.25rem;
    h1 { font-size: clamp(2.2rem, 11.8vw, 2.875rem); }
    p { width: 100%; font-size: 0.6875rem; }
  }
`;

const Rail = styled.div`
  display: grid;
  grid-template-columns: 86px 1fr 24px;
  gap: 5px;
  align-items: center;
  margin: 17px 0 31px;
  &::before, &::after { content: ""; height: 2px; }
  &::before { grid-column: 1; grid-row: 1; background: var(--cyan); }
  &::after { grid-column: 3; grid-row: 1; background: var(--magenta); }
  span { grid-column: 2; grid-row: 1; height: 1px; background: var(--border); }

  @media (max-width: 640px) {
    grid-template-columns: 38px 1fr 13px;
    margin: 13px 0 20px;
  }
`;

const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  padding: 0 0 3.5rem;
  margin: 0;
  list-style: none;

  @media (max-width: 970px) { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  @media (max-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    padding-bottom: 1.75rem;
  }
`;

const Card = styled(Link)`
  display: block;
  height: 100%;
  padding: 11px 11px 9px;
  border: 1px solid var(--border);
  border-radius: 5px;
  background: var(--card);

  &:hover, &:focus-visible { border-color: var(--cyan); }

  @media (max-width: 640px) { padding: 7px; }
`;

const Info = styled.div`
  display: grid;
  gap: 4px;
  align-content: start;
  min-height: 73px;
  margin-top: 11px;
  padding-inline: 2px;

  h2 {
    min-width: 0;
    font: italic 800 clamp(1.15rem, 1.75vw, 1.5625rem)/1.08 var(--display);
    letter-spacing: -0.025em;
    overflow-wrap: anywhere;
  }

  @media (max-width: 640px) {
    margin-top: 7px;
    gap: 3px;
    h2 { font-size: clamp(0.875rem, 4.35vw, 1.0625rem); }
  }
`;

const Record = styled.span`
  color: var(--cyan);
  font-size: 0.6875rem;
  letter-spacing: 0.09em;
`;

const Metadata = styled.p`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.125rem 0.5rem;
  flex-wrap: wrap;
  color: var(--muted);
  font-size: 0.75rem;

  [data-available="true"] { color: var(--magenta); }

  @media (max-width: 640px) { font-size: 0.675rem; }
`;

export function Catalog({ characters }: { characters: readonly Character[] }) {
  return (
    <Shell>
      <SiteHeader />
      <main id="catalogo">
        <Heading><h1>Personagens</h1><p>{characters.length} personagens</p></Heading>
        <Rail aria-hidden="true"><span /></Rail>
        <Grid aria-label="Catálogo de personagens">
          {characters.map((character, index) => (
            <li key={character.slug}>
              <Card href={`/personagens/${character.slug}`} prefetch={false}>
                <Artwork src={portraitPath(character.slug)} eager={index < 4} />
                <Info>
                  <Record>Nº {character.number}</Record>
                  <h2>{character.name}</h2>
                  <Metadata>
                    <span>{character.species}</span>
                    <span data-available={character.available}>{character.available ? "Disponível" : "Adotado"}</span>
                  </Metadata>
                </Info>
              </Card>
            </li>
          ))}
        </Grid>
      </main>
    </Shell>
  );
}
