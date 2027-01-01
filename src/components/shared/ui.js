import React from 'react';
import styled, { css } from 'styled-components';

const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';

// Type is 14 / 16 / 24 plus the name in the hero. Spacing is in steps of 8, with 4 for tight pairs.

// Only for surfaces that something passes behind: the nav bar and the pipeline panel.
export const glass = css`
  background: ${({ theme }) => theme.card};

  @supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
    background: var(--glass-tint, var(--glass));
    -webkit-backdrop-filter: blur(16px) saturate(140%);
    backdrop-filter: blur(16px) saturate(140%);
    box-shadow: inset 0 1px 0 var(--glass-edge);
  }

  @media (prefers-reduced-transparency: reduce) {
    background: ${({ theme }) => theme.card};
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
`;

const Outer = styled.section`
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 24px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 24px 64px;
  position: relative;
  padding: 80px 0;

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
    padding: 56px 0;
  }
`;

const Heading = styled.header`
  h2 {
    font-size: 24px;
    line-height: 32px;
    font-weight: 500;
    color: ${({ theme }) => theme.text_primary};
  }

  p {
    margin-top: 8px;
    max-width: 44ch;
    font-size: 16px;
    line-height: 24px;
    color: ${({ theme }) => theme.text_secondary};
  }
`;

export const Section = ({ id, title, note, children }) => (
  <Outer id={id}>
    <Grid className="arrive">
      <Heading className="arrive-heading">
        <h2>{title}</h2>
        {note && <p>{note}</p>}
      </Heading>
      <div className="arrive-content">{children}</div>
    </Grid>
  </Outer>
);

const control = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 24px;
  border-radius: 8px;
  font: inherit;
  font-size: 16px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 150ms ${ease}, border-color 150ms ${ease}, opacity 150ms ${ease};

  @media (max-width: 480px) {
    padding: 0 16px;
  }

  &:active:not(:disabled) {
    transform: translateY(1px);
  }

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }
`;

export const Button = styled.button`
  ${control}
  border: 1px solid ${({ theme }) => theme.text_primary};
  background: ${({ theme }) => theme.text_primary};
  color: ${({ theme }) => theme.bg};

  &:hover:not(:disabled) {
    opacity: 0.86;
  }
`;

export const QuietButton = styled.button`
  ${control}
  border: 1px solid var(--line-strong);
  background: transparent;
  color: ${({ theme }) => theme.text_primary};

  &:hover {
    background: ${({ theme }) => theme.card_light};
  }
`;

export const linkStyle = css`
  color: ${({ theme }) => theme.text_primary};
  text-decoration: underline;
  text-decoration-color: var(--line-strong);
  text-underline-offset: 4px;
  transition: color 150ms ${ease}, text-decoration-color 150ms ${ease};

  &:hover {
    color: var(--accent);
    text-decoration-color: currentColor;
  }
`;

export const TextLink = styled.a`
  ${linkStyle}
`;

export const TextButton = styled.button`
  ${linkStyle}
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  font-size: 16px;
  cursor: pointer;
`;

export const Tabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px 24px;
  margin-bottom: 24px;
  border-bottom: 1px solid var(--line);
`;

export const Tab = styled.button`
  min-height: 48px;
  margin-bottom: -1px;
  padding: 0;
  border: 0;
  border-bottom: 2px solid transparent;
  background: none;
  font: inherit;
  font-size: 16px;
  cursor: pointer;
  color: ${({ theme }) => theme.text_secondary};
  transition: color 150ms ${ease};

  &:hover {
    color: ${({ theme }) => theme.text_primary};
  }

  &[aria-pressed='true'] {
    color: ${({ theme }) => theme.text_primary};
    border-bottom-color: var(--accent);
  }
`;

// Rows separated by hairlines. Used wherever the page lists things.
export const Rows = styled.ul`
  list-style: none;

  > li {
    padding: 24px 0;
    border-top: 1px solid var(--line);
  }

  > li:first-child {
    padding-top: 0;
    border-top: 0;
  }

  > li:last-child {
    padding-bottom: 0;
  }
`;

export const Meta = styled.p`
  font-size: 14px;
  line-height: 24px;
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.text_secondary};
`;
