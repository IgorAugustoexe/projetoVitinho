"use client";

import Link from "next/link";
import styled from "styled-components";

export const Shell = styled.div`
  width: min(100% - 2 * var(--edge), 80rem);
  margin-inline: auto;
  --edge: clamp(1rem, 5.55vw, 5rem);

  @media (max-width: 640px) {
    --edge: 1rem;
  }
`;

const Masthead = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 1.8125rem 1.9375rem;
  border-bottom: 1px solid var(--border);
  font-size: 0.75rem;
  color: var(--muted);

  @media (max-width: 640px) {
    padding-block: 1.4375rem 0.9375rem;
    font-size: 0.6875rem;
  }
`;

const Brand = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5625rem;
  color: var(--text);
  font: italic 900 1.375rem/1 var(--display);
  letter-spacing: 0.115em;

  @media (max-width: 640px) {
    font-size: 1.125rem;
  }
`;

const Symbol = styled.span`
  position: relative;
  width: 13px;
  height: 17px;

  &::before,
  &::after {
    content: "";
    position: absolute;
    width: 3px;
  }
  &::before {
    left: 0;
    top: 1px;
    height: 13px;
    background: var(--cyan);
  }
  &::after {
    left: 6px;
    top: 5px;
    height: 9px;
    background: var(--magenta);
  }
`;

export function SiteHeader() {
  return (
    <Masthead>
      <Brand href="/" aria-label="Aernas, catálogo de personagens">
        <Symbol aria-hidden="true" />
        AERNAS
      </Brand>
      <span>Catalogo do Vitinho</span>
    </Masthead>
  );
}
