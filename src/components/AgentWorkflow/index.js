import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { agentWorkflowSteps } from '../../data/constants';
import { Meta } from '../shared/ui';

const Layout = styled.div`
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  gap: 24px 40px;

  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Steps = styled.ol`
  display: grid;
  align-content: start;
  gap: 4px;
  list-style: none;

  button {
    width: 100%;
    min-height: 44px;
    padding: 0 12px;
    border: 0;
    border-radius: 8px;
    background: none;
    font: inherit;
    font-size: 15px;
    text-align: left;
    cursor: pointer;
    color: ${({ theme }) => theme.text_secondary};
    transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  button:hover {
    color: ${({ theme }) => theme.text_primary};
  }

  button[aria-pressed='true'] {
    background: ${({ theme }) => theme.card_light};
    color: ${({ theme }) => theme.text_primary};
  }
`;

const Detail = styled.div`
  min-height: 280px;
  font-size: 15px;
  line-height: 24px;
  color: ${({ theme }) => theme.text_secondary};

  h3 {
    margin-bottom: 8px;
    font-size: 18px;
    line-height: 24px;
    font-weight: 500;
    color: ${({ theme }) => theme.text_primary};
  }

  p {
    max-width: 60ch;
    margin-bottom: 12px;
  }
`;

const Result = styled.p`
  padding-top: 12px;
  border-top: 1px solid var(--line);
  color: ${({ theme }) => theme.text_primary};
`;

const AgentWorkflow = ({ vocPayload, runPipeline, pipelineSteps = [], onPipelineComplete }) => {
  const [active, setActive] = useState(0);
  const step = agentWorkflowSteps[active];

  useEffect(() => {
    if (!runPipeline || !pipelineSteps.length) return undefined;

    let i = 0;
    setActive(pipelineSteps[0]);
    const interval = setInterval(() => {
      i += 1;
      if (i < pipelineSteps.length) {
        setActive(pipelineSteps[i]);
      } else {
        clearInterval(interval);
        onPipelineComplete?.();
      }
    }, 900);

    return () => clearInterval(interval);
  }, [runPipeline, pipelineSteps, onPipelineComplete]);

  return (
    <Layout>
      <Steps>
        {agentWorkflowSteps.map((item, i) => (
          <li key={item.id}>
            <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
              {item.name}
            </button>
          </li>
        ))}
      </Steps>
      <Detail aria-live="polite">
        <h3>{step.name}</h3>
        <p>{step.description}</p>
        <Meta as="p">{step.tech.join(', ')}</Meta>
        {vocPayload && step.vocClassifierStep && (
          <Result>
            Your feedback reads as {vocPayload.sentiment}, about{' '}
            {vocPayload.themes.join(', ').toLowerCase()}. {vocPayload.suggestedAction}
          </Result>
        )}
      </Detail>
    </Layout>
  );
};

export default AgentWorkflow;
