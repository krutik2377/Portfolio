import React, { useCallback, useState } from 'react';
import VoCClassifier from '../VoCClassifier';
import AgentWorkflow from '../AgentWorkflow';
import { agentWorkflowSteps } from '../../data/constants';
import { sectionDescriptions } from '../../styles/tokens';
import { Section, Tab, Tabs } from '../shared/ui';

const pipelineSteps = agentWorkflowSteps
  .map((step, i) => (step.vocPipeline ? i : null))
  .filter((i) => i !== null);

const AIPlayground = () => {
  const [tab, setTab] = useState('classifier');
  const [payload, setPayload] = useState(null);
  const [running, setRunning] = useState(false);
  const onComplete = useCallback(() => setRunning(false), []);

  const follow = (result) => {
    setPayload(result);
    setRunning(true);
    setTab('agents');
  };

  return (
    <Section id="playground" title="Feedback classifier" note={sectionDescriptions.playground}>
      <Tabs>
        <Tab type="button" aria-pressed={tab === 'classifier'} onClick={() => setTab('classifier')}>
          Classifier
        </Tab>
        <Tab type="button" aria-pressed={tab === 'agents'} onClick={() => setTab('agents')}>
          Example agent flow
        </Tab>
      </Tabs>
      {tab === 'classifier' ? (
        <VoCClassifier onRunPipeline={follow} />
      ) : (
        <AgentWorkflow
          vocPayload={payload}
          runPipeline={running}
          pipelineSteps={pipelineSteps}
          onPipelineComplete={onComplete}
        />
      )}
    </Section>
  );
};

export default AIPlayground;
