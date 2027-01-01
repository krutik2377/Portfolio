import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import { results } from '../../data/constants';
import { useOnArrival } from '../../hooks/useOnArrival';
import { Section, Tab, Tabs } from '../shared/ui';

const Row = styled.div`
  display: grid;
  grid-template-columns: 192px minmax(0, 1fr) 160px;
  align-items: center;
  gap: 8px 24px;
  min-height: 56px;
  font-size: 16px;
  line-height: 24px;
  color: ${({ theme }) => theme.text_primary};

  strong {
    font-size: 24px;
    font-weight: 500;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }

  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr) auto;
    padding: 16px 0;
  }
`;

const Track = styled.div`
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  background: ${({ theme }) => theme.card_light};

  div {
    height: 100%;
    background: var(--accent);
    transform-origin: left;
    transition: transform 800ms cubic-bezier(0.22, 1, 0.36, 1);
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
  // The bars start at the baseline and drop to the result when they come into view. The figures always show.
  const [arrived, setArrived] = useState(false);
  const rows = useRef(null);
  const arrive = () => setArrived(true);
  const choose = (value) => {
    setAfter(value);
    arrive();
  };
  useOnArrival(rows, arrive, { amount: 0.5, stay: 150, onSkip: arrive });

  return (
    <Section
      id="results"
      title="What changed at DFSA / J360x"
    >
      <Tabs>
        <Tab type="button" aria-pressed={!after} onClick={() => choose(false)}>Before</Tab>
        <Tab type="button" aria-pressed={after} onClick={() => choose(true)}>After</Tab>
      </Tabs>
      <div ref={rows}>
        {results.map((row, i) => {
          const value = after && arrived ? row.after : row.before;
          return (
            <Row key={row.label}>
              <span>{row.label}</span>
              <Track>
                <div style={{ transform: `scaleX(${value / row.before})`, transitionDelay: `${i * 80}ms` }} />
              </Track>
              <strong>{show(row, after)}</strong>
            </Row>
          );
        })}
      </div>
    </Section>
  );
};

export default Results;
