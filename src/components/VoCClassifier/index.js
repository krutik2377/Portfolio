import React, { useMemo, useState } from 'react';
import styled from 'styled-components';
import { classifyFeedback, SAMPLE_FEEDBACK } from '../../utils/vocClassifier';
import { Button, QuietButton, TextButton } from '../shared/ui';

const TextArea = styled.textarea`
  display: block;
  width: 100%;
  min-height: 112px;
  margin-top: 8px;
  padding: 12px;
  border: 1px solid var(--field);
  border-radius: 8px;
  background: transparent;
  font: inherit;
  font-size: 16px;
  line-height: 24px;
  resize: vertical;
  color: ${({ theme }) => theme.text_primary};
`;

const Label = styled.label`
  font-size: 14px;
  line-height: 20px;
  color: ${({ theme }) => theme.text_secondary};
`;

const Line = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 20px;
  margin-top: 16px;
  font-size: 15px;
  color: ${({ theme }) => theme.text_secondary};
`;

const Output = styled.dl`
  display: grid;
  grid-template-columns: 136px minmax(0, 1fr);
  gap: 12px 24px;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
  font-size: 15px;
  line-height: 24px;

  dt {
    color: ${({ theme }) => theme.text_secondary};
  }

  dd {
    max-width: 60ch;
    color: ${({ theme }) => theme.text_primary};
  }

  @media (max-width: 480px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;

    dd {
      margin-bottom: 12px;
    }
  }
`;

const sentence = (word) => word.charAt(0).toUpperCase() + word.slice(1);

const VoCClassifier = ({ onRunPipeline }) => {
  const [input, setInput] = useState(SAMPLE_FEEDBACK[0].text);
  const [analyzed, setAnalyzed] = useState(true);
  const result = useMemo(() => (analyzed ? classifyFeedback(input) : null), [input, analyzed]);

  return (
    <div>
      <Label htmlFor="feedback">Customer feedback</Label>
      <TextArea
        id="feedback"
        value={input}
        onChange={(event) => {
          setInput(event.target.value);
          setAnalyzed(false);
        }}
      />
      <Line>
        <Button type="button" onClick={() => setAnalyzed(true)} disabled={!input.trim()}>
          Classify
        </Button>
        <span>Or try</span>
        {SAMPLE_FEEDBACK.map((sample) => (
          <TextButton
            key={sample.label}
            type="button"
            onClick={() => {
              setInput(sample.text);
              setAnalyzed(true);
            }}
          >
            {sample.label}
          </TextButton>
        ))}
      </Line>

      {result && (
        <>
          <Output>
            <dt>Sentiment</dt>
            <dd>
              {sentence(result.sentiment)}, from {result.matchCount} matched keywords
            </dd>
            <dt>Themes</dt>
            <dd>{result.themes.join(', ')}</dd>
            {result.highlights.length > 0 && (
              <>
                <dt>Matched words</dt>
                <dd>{result.highlights.join(', ')}</dd>
              </>
            )}
            <dt>Suggested action</dt>
            <dd>{result.suggestedAction}</dd>
          </Output>
          <Line>
            <QuietButton type="button" onClick={() => onRunPipeline(result)}>
              Follow it through the agents
            </QuietButton>
          </Line>
        </>
      )}
    </div>
  );
};

export default VoCClassifier;
