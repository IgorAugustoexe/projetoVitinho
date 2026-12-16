import styled from "styled-components";

export const Panel = styled.section`
  display: grid;
  gap: 15px;
  padding: 21px 19px;
  border-radius: 8px;
  background: var(--card);
  border: 1px solid var(--border);

  h2 { font: italic 900 1.75rem/1.1 var(--display); }
  header p { margin-top: 6px; font-size: 0.8125rem; line-height: 1.45; color: var(--muted); }
`;

export const BaseItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: var(--guide);
  border-radius: 4px;
  padding: 10px 11px;
  font-size: 0.8125rem;

  strong { display: block; font-weight: 600; }
  small { color: var(--cyan); font-weight: 500; font-size: 0.625rem; letter-spacing: 0.06em; }
  > span { white-space: nowrap; font-weight: 600; }
`;

export const Options = styled.fieldset`
  display: grid;
  gap: 7px;
  padding: 0;
  margin: 0;
  min-inline-size: 0;
  border: 0;

  legend {
    padding: 0;
    margin-bottom: 7px;
    color: var(--muted);
    font-weight: 500;
    font-size: 0.6875rem;
    letter-spacing: 0.09em;
  }
`;

export const Option = styled.label`
  position: relative;
  min-height: 48px;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  padding: 8px 11px;
  border: 1px solid var(--border);
  border-radius: 4px;
  background: var(--art);
  cursor: pointer;

  input {
    appearance: none;
    width: 17px;
    height: 17px;
    margin: 0;
    border: 1px solid var(--border);
    border-radius: 3px;
    background: var(--background);
    cursor: inherit;
  }

  input:checked { box-shadow: inset 0 0 0 3px var(--background); background: var(--cyan); }
  &:has(:checked), &:hover { border-color: var(--cyan); }
  strong, small { display: block; }
  strong { font-size: 0.8125rem; font-weight: 600; }
  small { margin-top: 2px; color: var(--muted); font-size: 0.6875rem; line-height: 1.3; }
  .price { white-space: nowrap; font-size: 0.6875rem; font-weight: 500; }
`;

export const Total = styled.p`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border-top: 1px solid var(--border);
  padding-top: 14px;
  font-size: 0.8125rem;
  font-weight: 500;

  output { color: var(--cyan); font: 800 1.875rem/1.15 var(--display); white-space: nowrap; }
`;

export const Primary = styled.button`
  display: grid;
  place-items: center;
  width: 100%;
  min-height: 46px;
  padding: 0.625rem 0.75rem;
  border: 1px solid transparent;
  border-radius: 5px;
  background: var(--cyan);
  color: var(--background);
  font-size: 0.875rem;
  font-weight: 650;
  cursor: pointer;

  &:hover { background: #8af8ed; }
`;

export const Secondary = styled(Primary)`
  color: var(--text);
  background: var(--art);
  border-color: var(--border);
  &:hover { background: var(--guide); }
`;

export const Note = styled.p`
  color: var(--muted);
  font-size: 0.6875rem;
  line-height: 1.4;
`;

export const Review = styled.dialog`
  width: min(32rem, calc(100% - 2rem));
  max-height: calc(100dvh - 2rem);
  overflow-y: auto;
  padding: 23px 24px;
  color: var(--text);
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 8px;

  &::backdrop { background: rgb(4 5 8 / 80%); }
  h2 { font: italic 900 clamp(1.85rem, 5vw, 2.3125rem)/1.1 var(--display); }
  header p { margin-top: 7px; color: var(--cyan); font-size: 0.875rem; }
  @media (max-width: 640px) { padding: 20px 16px; }
`;

export const ReviewForm = styled.form`
  display: grid;
  gap: 15px;
`;

export const ReviewItems = styled.ul`
  padding: 12px 0 0;
  margin: 0;
  border-top: 1px solid var(--border);
  list-style: none;
  display: grid;
  gap: 9px;

  li {
    display: flex;
    justify-content: space-between;
    gap: 15px;
    font-size: 0.8125rem;
  }
  li span:last-child { white-space: nowrap; }
`;

export const Contact = styled.fieldset`
  display: grid;
  gap: 9px;
  padding: 0;
  margin: 0;
  border: 0;
  min-inline-size: 0;

  legend { margin-bottom: 8px; padding: 0; font-size: 0.875rem; font-weight: 600; }
  label { display: grid; gap: 5px; color: var(--muted); font-size: 0.75rem; }
  input {
    width: 100%;
    min-height: 40px;
    padding: 8px 10px;
    border: 1px solid var(--border);
    border-radius: 4px;
    background: var(--art);
    color: var(--text);
    font-size: 0.875rem;
  }
  input::placeholder { color: var(--muted); }
`;

export const Confirmation = styled.div`
  display: grid;
  gap: 13px;
  p { color: var(--muted); font-size: 0.875rem; line-height: 1.5; }
  p:first-child { color: var(--cyan); font-size: 0.6875rem; letter-spacing: 0.08em; }
`;
