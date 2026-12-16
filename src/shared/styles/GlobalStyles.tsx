"use client";

import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  :root {
    color-scheme: dark;
    --background: #080b12;
    --card: #101521;
    --art: #151d2c;
    --guide: #1b273a;
    --border: #283344;
    --text: #f5f7fc;
    --muted: #aab8ce;
    --cyan: #49f4e4;
    --magenta: #ff64ab;
    --display: "Archivo Variable", Arial, sans-serif;
    --body: "Geologica Variable", Arial, sans-serif;
  }

  *, *::before, *::after { box-sizing: border-box; }
  body {
    margin: 0;
    background: var(--background);
    color: var(--text);
    font-family: var(--body);
    font-size: 1rem;
    -webkit-font-smoothing: antialiased;
  }

  h1, h2, p, figure, dl, dd { margin: 0; }
  a { color: inherit; text-decoration: none; }
  button, input { font: inherit; }
  :focus-visible { outline: 2px solid var(--cyan); outline-offset: 4px; }
`;
