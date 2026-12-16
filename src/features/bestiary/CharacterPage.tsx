"use client";

import Link from "next/link";
import styled from "styled-components";
import { Shell, SiteHeader } from "@/shared/components/SiteHeader";
import { AdoptionPanel } from "./AdoptionPanel";
import { Artwork } from "./Artwork";
import { artworkPath, type Character } from "./characters";

const Back = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 1.4375rem;
  padding-block: 5px;
  color: var(--cyan);
  font-size: 0.8125rem;
  font-weight: 500;

  &::before { content: ""; width: 14px; height: 2px; background: currentColor; }
  &:hover { text-decoration: underline; }

  @media (max-width: 640px) { margin-top: 0.9375rem; }
`;

const Title = styled.header`
  display: grid;
  gap: 8px;
  margin-top: 12px;
  margin-bottom: 23px;

  h1 {
    font: italic 900 clamp(2.75rem, 5.15vw, 4.625rem)/1.045 var(--display);
    letter-spacing: -0.045em;
    overflow-wrap: anywhere;
  }

  @media (max-width: 640px) {
    margin-top: 9px;
    margin-bottom: 15px;
    h1 { font-size: clamp(2.125rem, 11.3vw, 2.75rem); }
  }
`;

const Identification = styled.p`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 9px;
  color: var(--muted);
  font-size: 0.6875rem;
  letter-spacing: 0.06em;
`;

const Badge = styled.span`
  width: fit-content;
  color: var(--cyan);
  border: 1px solid currentColor;
  border-radius: 3px;
  padding: 5px 9px;
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.055em;
  line-height: 1.2;

  &[data-adopted="true"] { color: var(--magenta); }
`;

const DetailGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.96fr) minmax(18rem, 1fr);
  grid-template-areas: "art aside" "profile aside";
  column-gap: clamp(1.5rem, 3.34vw, 3rem);
  row-gap: 18px;
  align-items: start;
  padding-bottom: 45px;

  .art { grid-area: art; min-width: 0; }
  .information { grid-area: profile; min-width: 0; }
  aside { grid-area: aside; min-width: 0; }

  @media (max-width: 740px) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: "art" "aside" "profile";
    gap: 15px;
    padding-bottom: 25px;
  }
`;

const DetailCard = styled.section`
  display: grid;
  gap: 13px;
  padding: 20px 19px;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 8px;

  h2 { font: italic 800 1.8125rem/1.12 var(--display); }
  p { color: var(--muted); font-size: 0.875rem; line-height: 1.55; }
  strong { color: var(--cyan); font-weight: 600; overflow-wrap: anywhere; }

  @media (max-width: 640px) {
    padding: 16px 14px;
    h2 { font-size: 1.5625rem; }
    p { font-size: 0.8125rem; }
  }
`;

const Facts = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  padding-top: 13px;
  border-top: 1px solid var(--border);
  dt { margin-bottom: 5px; color: var(--muted); font-size: 0.6875rem; }
  dd { font-size: 0.875rem; font-weight: 600; overflow-wrap: anywhere; }
  @media (max-width: 640px) { dd { font-size: 0.75rem; } }
`;

export function CharacterPage({ character }: { character: Character }) {
  const { name, number, species, region, role, summary, guardian, available, slug } = character;
  return (
    <Shell>
      <SiteHeader />
      <main>
        <Back href="/">Voltar ao catálogo</Back>
        <Title>
          <Identification>
            <span>Nº {number}</span>
            <Badge data-adopted={!available}>{available ? "DISPONÍVEL PARA ADOÇÃO" : "ADOTADO"}</Badge>
          </Identification>
          <h1>{name}</h1>
        </Title>

        <DetailGrid>
          <div className="art"><Artwork hero src={artworkPath(slug)} alt={`Ilustração de ${name}`} /></div>

          <aside aria-label={available ? "Pedido de adoção" : "Registro de adoção"}>
            {available ? <AdoptionPanel characterName={name} /> : (
              <DetailCard>
                <Badge data-adopted="true">PERSONAGEM ADOTADO</Badge>
                <h2>Guardião do personagem</h2>
                <strong>{guardian}</strong>
                <p>Este personagem já foi adotado. A ficha e a arte continuam disponíveis para consulta.</p>
              </DetailCard>
            )}
          </aside>

          <DetailCard className="information">
            <h2>Sobre o personagem</h2>
            <p>{summary}</p>
            <Facts>
              <div><dt>Espécie</dt><dd>{species}</dd></div>
              <div><dt>Região</dt><dd>{region}</dd></div>
              <div><dt>Classe</dt><dd>{role}</dd></div>
            </Facts>
          </DetailCard>
        </DetailGrid>
      </main>
    </Shell>
  );
}
