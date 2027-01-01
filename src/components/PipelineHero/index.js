import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { Bio, pipelineStages } from '../../data/constants';
import { Button, QuietButton, TextLink, glass } from '../shared/ui';
import { useOnArrival } from '../../hooks/useOnArrival';
import CodeRelief from './CodeRelief';
import DotField from './DotField';
import { EDGES, NODE, usePipeline } from './usePipeline';

const NODE_W = 132;
const NODE_H = 72;
const WIDE = [[0.09, 0.26], [0.26, 0.72], [0.43, 0.26], [0.6, 0.72], [0.77, 0.26], [0.92, 0.72]];
const TALL = [[0.25, 0.08], [0.75, 0.24], [0.25, 0.41], [0.75, 0.58], [0.25, 0.75], [0.75, 0.92]];
const ARROWS = {
  ArrowLeft: [-0.03, 0],
  ArrowRight: [0.03, 0],
  ArrowUp: [0, -0.04],
  ArrowDown: [0, 0.04],
};

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const edgePath = ([from, to, isReturn], points, tall) => {
  const [x1, y1] = points[from];
  const [x2, y2] = points[to];
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  if (isReturn) {
    const fromHuman = from === NODE.HUMAN;
    return `M${x1} ${y1}Q${mx + (fromHuman ? -10 : 58)} ${my + (fromHuman ? 70 : 0)} ${x2} ${y2}`;
  }
  return tall
    ? `M${x1} ${y1}C${x1} ${my} ${x2} ${my} ${x2} ${y2}`
    : `M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
};

const PipelineHero = () => {
  const stageRef = useRef(null);
  const pathRefs = useRef([]);
  const packetRef = useRef(null);
  const drag = useRef(null);
  const titleRef = useRef(null);
  const [size, setSize] = useState({ width: 1100, height: 430 });
  const [moved, setMoved] = useState({});
  const [wave, setWave] = useState(null);
  const [approvals, setApprovals] = useState(0);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const measure = () => setSize({ width: stage.clientWidth, height: stage.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const tall = size.width < 580;
  const layout = tall ? 'tall' : 'wide';
  const home = tall ? TALL : WIDE;
  const spots = home.map((spot, i) => moved[`${layout}-${i}`] || spot);
  const points = spots.map(([x, y]) => [
    clamp(x * size.width, NODE_W / 2 + 2, size.width - NODE_W / 2 - 2),
    clamp(y * size.height, NODE_H / 2 + 2, size.height - NODE_H / 2 - 2),
  ]);

  const place = (i, spot) => setMoved((all) => ({ ...all, [`${layout}-${i}`]: spot }));

  const movePacket = useCallback((edge, isLive) => {
    const path = pathRefs.current[edge];
    const packet = packetRef.current;
    if (!path || !packet || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return Promise.resolve();
    }
    return new Promise((done) => {
      const began = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - began) / 650);
        if (!isLive() || progress === 1) {
          packet.setAttribute('opacity', 0);
          done();
          return;
        }
        const point = path.getPointAtLength(path.getTotalLength() * progress);
        packet.setAttribute('cx', point.x);
        packet.setAttribute('cy', point.y);
        packet.setAttribute('opacity', 1);
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, []);

  const { nodes, lit, selected, message, waiting, pick, start, approve, sendBack } =
    usePipeline(movePacket);
  const stage = pipelineStages[selected];

  // The pipeline shows itself once, unless the visitor got to it first. Screen readers stay quiet until someone uses it.
  const [touched, setTouched] = useState(false);
  const touch = () => setTouched(true);
  useOnArrival(stageRef, () => {
    if (!touched) start();
  });

  const onApprove = () => {
    const [x, y] = points[NODE.HUMAN];
    setWave({ x, y });
    setApprovals((count) => count + 1);
    titleRef.current.focus({ preventScroll: true });
    approve();
  };
  const onSendBack = () => {
    titleRef.current.focus({ preventScroll: true });
    sendBack();
  };

  // On touch screens a swipe should scroll the page, so dragging is for mouse and pen.
  const onPointerDown = (event, i) => {
    if (event.pointerType === 'touch') return;
    drag.current = { i, x: event.clientX, y: event.clientY, from: points[i], moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event) => {
    const d = drag.current;
    if (!d || !d.from) return;
    const dx = event.clientX - d.x;
    const dy = event.clientY - d.y;
    if (Math.hypot(dx, dy) > 5) d.moved = true;
    if (d.moved) place(d.i, [(d.from[0] + dx) / size.width, (d.from[1] + dy) / size.height]);
  };
  const onPointerEnd = () => {
    if (drag.current) drag.current.from = null;
  };
  const onNodeClick = (i) => {
    const wasDrag = drag.current?.moved;
    drag.current = null;
    if (!wasDrag) pick(i);
  };
  const onKeyDown = (event, i) => {
    const nudge = ARROWS[event.key];
    if (!nudge) return;
    event.preventDefault();
    place(i, [
      clamp(points[i][0] / size.width + nudge[0], 0, 1),
      clamp(points[i][1] / size.height + nudge[1], 0, 1),
    ]);
  };

  return (
    <Hero id="about">
      <CodeRelief approvals={approvals} />
      <Intro>
        <h1>{Bio.name}</h1>
        <Role>{Bio.title}</Role>
        <p>{Bio.description}</p>
        <Proof>
          {Bio.proof.map((result, i) => (
            <React.Fragment key={result}>
              {i > 0 && ', '}
              <span>{result}</span>
            </React.Fragment>
          ))}
        </Proof>
        <p>{Bio.availability}</p>
        <Actions>
          <Button as="a" href={Bio.resume} target="_blank" rel="noreferrer">View resume</Button>
          <QuietButton as="a" href="#experience">See experience</QuietButton>
          <Contacts>
            <TextLink href={Bio.linkedin} target="_blank" rel="noreferrer">LinkedIn</TextLink>
            <TextLink href={Bio.github} target="_blank" rel="noreferrer">GitHub</TextLink>
            <TextLink href={`mailto:${Bio.email}`}>Email</TextLink>
          </Contacts>
        </Actions>
        <Caption>Behind this: the code that runs the pipeline below, lit by your cursor. Click it for a ripple</Caption>
      </Intro>

      <Panel data-panel onPointerDownCapture={touch} onKeyDownCapture={touch}>
        <Bar>
          <div>
            <h2>How a change gets approved</h2>
            <p>A simulation of the agent system I designed. Run it, break it, or drag the steps around.</p>
          </div>
          <Actions>
            <Button type="button" onClick={() => start()}>Run</Button>
            <QuietButton type="button" onClick={() => start({ breakTest: true })}>Break a test</QuietButton>
          </Actions>
        </Bar>

        <Stage ref={stageRef}>
          <DotField wave={wave} />
          <svg aria-hidden="true">
            {EDGES.map((edge, i) => (
              <Edge
                key={edge.join('-')}
                ref={(el) => {
                  pathRefs.current[i] = el;
                }}
                d={edgePath(edge, points, tall)}
                $on={lit.includes(i)}
                $back={edge[2]}
              />
            ))}
            <Packet ref={packetRef} r="5" opacity="0" />
          </svg>
          {pipelineStages.map((item, i) => (
            <Node
              key={item.name}
              type="button"
              style={{ left: points[i][0], top: points[i][1] }}
              $state={nodes[i].state}
              $human={i === NODE.HUMAN}
              aria-pressed={i === selected}
              onPointerDown={(event) => onPointerDown(event, i)}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerEnd}
              onPointerCancel={onPointerEnd}
              onClick={() => onNodeClick(i)}
              onKeyDown={(event) => onKeyDown(event, i)}
            >
              <b>{item.name}</b>
              <span>{nodes[i].label}</span>
            </Node>
          ))}
        </Stage>

        <Detail>
          <div>
            <h3 ref={titleRef} tabIndex={-1} aria-live={touched ? 'polite' : 'off'}>{message || stage.title}</h3>
            <p>{stage.text}</p>
            {waiting && (
              <Actions>
                <Approve type="button" onClick={onApprove}>Approve</Approve>
                <QuietButton type="button" onClick={onSendBack}>Send it back</QuietButton>
              </Actions>
            )}
          </div>
          <Figure>
            <strong>{stage.metric}</strong>
            <span>{stage.metricLabel}</span>
          </Figure>
        </Detail>
      </Panel>
    </Hero>
  );
};

const Hero = styled.section`
  position: relative;
  padding-bottom: 80px;

  > canvas {
    height: 840px;
  }

  @media (max-width: 759px) {
    padding-bottom: 56px;

    > canvas {
      height: 208px;
    }
  }
`;
const Intro = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 1160px;
  min-height: 600px;
  margin: 0 auto;
  padding: 48px 24px;

  @media (max-width: 759px) {
    min-height: 0;
    padding: 144px 24px 48px;
  }

  h1 {
    margin-bottom: 16px;
    font-size: clamp(40px, 5.6vw, 64px);
    line-height: 1.05;
    font-weight: 500;
    letter-spacing: -0.03em;
    color: ${({ theme }) => theme.text_primary};
  }

  p {
    max-width: 34rem;
    font-size: 16px;
    line-height: 24px;
    color: ${({ theme }) => theme.text_secondary};
  }

  p + p {
    margin-top: 16px;
  }
`;
const Role = styled.p`
  && {
    margin-bottom: 16px;
    font-size: 24px;
    line-height: 32px;
    color: ${({ theme }) => theme.text_primary};
  }
`;
const Proof = styled.p`
  && {
    color: ${({ theme }) => theme.text_primary};
  }

  span {
    white-space: nowrap;
  }
`;
const Contacts = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  min-height: 48px;
  padding-left: 8px;
  font-size: 16px;

  @media (max-width: 480px) {
    padding-left: 0;
  }
`;
const Caption = styled.p`
  && {
    margin-top: 32px;
    font-size: 14px;
    line-height: 24px;
  }

  @media (hover: none) {
    display: none;
  }
`;
const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 24px;
`;
const Approve = styled(Button)`
  background: var(--highlight);
  border-color: var(--highlight);
  color: var(--on-accent);
`;
const Panel = styled.div`
  position: relative;
  max-width: 1112px;
  margin: 0 auto;
  border: 1px solid var(--line);
  border-radius: 16px;
  overflow: hidden;
  ${glass}

  @media (max-width: 1160px) {
    margin: 0 24px;
  }
`;
const Bar = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px 32px;
  padding: 24px;

  h2 {
    font-size: 24px;
    line-height: 32px;
    font-weight: 500;
    color: ${({ theme }) => theme.text_primary};
  }

  p {
    margin-top: 4px;
    font-size: 16px;
    line-height: 24px;
    color: ${({ theme }) => theme.text_secondary};
  }

  ${Actions} {
    margin-top: 0;
  }
`;
const Stage = styled.div`
  position: relative;
  height: 360px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  background: ${({ theme }) => theme.bg};

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  @media (max-width: 628px) {
    height: 560px;
  }
`;
const Edge = styled.path`
  fill: none;
  stroke-width: 1.5;
  stroke: ${({ theme, $on, $back }) => {
    if (!$on) return 'var(--line-strong)';
    return $back ? theme.text_secondary : 'var(--accent)';
  }};
  stroke-dasharray: ${({ $back }) => ($back ? '4 6' : 'none')};
`;
const Packet = styled.circle`
  fill: var(--accent);
`;
const nodeBorder = ({ theme, $state, $human }) => {
  if ($human && ($state === 'waiting' || $state === 'done')) return 'var(--highlight)';
  if ($state === 'fail') return theme.negative;
  if ($state === 'busy' || $state === 'done') return 'var(--accent)';
  return 'var(--line-strong)';
};
const Node = styled.button`
  position: absolute;
  width: ${NODE_W}px;
  min-height: ${NODE_H}px;
  margin: -${NODE_H / 2}px 0 0 -${NODE_W / 2}px;
  padding: 8px;
  text-align: left;
  font: inherit;
  border: 1px solid ${nodeBorder};
  border-radius: 8px;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text_primary};
  transition: border-color 150ms cubic-bezier(0.22, 1, 0.36, 1),
    background-color 150ms cubic-bezier(0.22, 1, 0.36, 1);

  &[aria-pressed='true'] {
    background: ${({ theme }) => theme.raised};
  }

  b {
    display: block;
    font-size: 16px;
    line-height: 24px;
    font-weight: 500;
  }

  span {
    font-size: 14px;
    line-height: 24px;
    color: ${({ theme, $state, $human }) => {
      if ($state === 'fail') return theme.negative;
      if ($human && $state === 'waiting') return 'var(--highlight)';
      return theme.text_secondary;
    }};
  }
`;
const Detail = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 200px;
  gap: 16px 48px;
  min-height: 192px;
  padding: 24px;

  h3 {
    font-size: 16px;
    line-height: 24px;
    font-weight: 500;
    color: ${({ theme }) => theme.text_primary};
  }

  p {
    margin-top: 8px;
    max-width: 64ch;
    font-size: 16px;
    line-height: 24px;
    color: ${({ theme }) => theme.text_secondary};
  }

  ${Actions} {
    margin-top: 16px;
  }

  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
    min-height: 320px;
    align-content: start;
  }
`;
const Figure = styled.div`
  strong {
    display: block;
    font-size: 24px;
    line-height: 32px;
    font-weight: 500;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
    color: ${({ theme }) => theme.text_primary};
  }

  span {
    font-size: 14px;
    line-height: 24px;
    color: ${({ theme }) => theme.text_secondary};
  }
`;
export default PipelineHero;
