import React, { useState } from 'react';
import styled from 'styled-components';
import { results } from '../../data/constants';
import { Section, Tab, Tabs } from '../shared/ui';

const Row = styled.div`
  display: grid;
  grid-template-columns: 192px minmax(0, 1fr) 112px;
  align-items: center;
  gap: 8px 24px;
  min-height: 56px;
  font-size: 15px;
  line-height: 24px;
  color: ${({ theme }) => theme.text_primary};

  strong {
    font-size: 20px;
    font-weight: 500;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }

  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr) auto;
    padding: 12px 0;
  }
`;

const Track = styled.div`
  height: 12px;
  border-radius: 4px;
  overflow: hidden;
  background: ${({ theme }) => theme.card_light};

  div {
    height: 100%;
    background: var(--accent);
    transform-origin: left;
    transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  @media (max-width: 640px) {
    grid-column: 1 / -1;
    grid-row: 2;
  }
`;

const show = (row, after) => {
  if (row.unit) return after ? `Under ${row.after} ${row.unit}` : `${row.before / 24} days`;
  return after ? `${row.before - row.after}% lower` : 'Baseline';
};

const Results = () => {
  const [after, setAfter] = useState(true);

  return (
    <Section
      id="results"
      title="What changed at DFSA / J360x"
    >
      <Tabs>
        <Tab type="button" aria-pressed={!after} onClick={() => setAfter(false)}>Before</Tab>
        <Tab type="button" aria-pressed={after} onClick={() => setAfter(true)}>After</Tab>
      </Tabs>
      {results.map((row) => {
        const value = after ? row.after : row.before;
        return (
          <Row key={row.label}>
            <span>{row.label}</span>
            <Track>
              <div style={{ transform: `scaleX(${value / row.before})` }} />
            </Track>
            <strong>{show(row, after)}</strong>
          </Row>
        );
      })}
    </Section>
  );
};

export default Results;
