import { useCallback, useEffect, useRef, useState } from 'react';

export const NODE = { ISSUE: 0, DEV: 1, QA: 2, EVAL: 3, HUMAN: 4, REVIEW: 5 };

// [from, to, isReturnPath]
export const EDGES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [2, 1, true],
  [4, 1, true],
];

const idle = () =>
  [0, 1, 2, 3, 4, 5].map((i) => ({ state: 'idle', label: i === NODE.ISSUE ? 'Ready' : 'Idle' }));

// Runs the simulated pipeline. Each run gets an id, and a newer run cancels an older one at its next step.
export const usePipeline = (movePacket) => {
  const [nodes, setNodes] = useState(idle);
  const [lit, setLit] = useState([]);
  const [selected, setSelected] = useState(NODE.ISSUE);
  const [message, setMessage] = useState('');
  const [waiting, setWaiting] = useState(false);
  const runId = useRef(0);
  const follow = useRef(true); // Off once a visitor picks a step, so a run doesn't pull them away from it.

  useEffect(
    () => () => {
      runId.current += 1;
    },
    []
  );

  const mark = (i, state, label) =>
    setNodes((all) => all.map((node, j) => (j === i ? { state, label } : node)));

  const select = useCallback((i) => {
    setSelected(i);
    setMessage('');
  }, []);
  const pick = useCallback(
    (i) => {
      follow.current = false;
      select(i);
    },
    [select]
  );

  const start = async ({ breakTest = false, revise = false } = {}) => {
    runId.current += 1;
    const id = runId.current;
    const live = () => id === runId.current;
    const pause = (ms) => new Promise((done) => setTimeout(done, ms));

    const work = async (i, busy, done) => {
      if (!live()) return;
      if (follow.current) select(i);
      mark(i, 'busy', busy);
      await pause(950);
      if (live()) mark(i, 'done', done);
    };
    const travel = async (edge) => {
      if (!live()) return;
      setLit((all) => [...all, edge]);
      await movePacket(edge, live);
    };

    follow.current = true;
    setWaiting(false);
    if (!revise) {
      setNodes(idle());
      setLit([]);
      await work(NODE.ISSUE, 'Opening', 'Picked up');
      await travel(0);
    }
    await work(NODE.DEV, revise ? 'Revising' : 'Writing code', 'Change ready');
    await travel(1);
    if (breakTest && live()) {
      select(NODE.QA);
      mark(NODE.QA, 'busy', 'Running checks');
      await pause(950);
      if (!live()) return;
      mark(NODE.QA, 'fail', 'Check failed');
      setMessage('A check failed, so the change goes back');
      await pause(1100);
      await travel(5);
      await work(NODE.DEV, 'Fixing', 'Fix ready');
      await travel(1);
    }
    await work(NODE.QA, 'Running checks', 'Checks passed');
    await travel(2);
    await work(NODE.EVAL, 'Scoring', 'Scored');
    await travel(3);
    if (!live()) return;
    select(NODE.HUMAN);
    mark(NODE.HUMAN, 'waiting', 'Waiting for you');
    setWaiting(true);
  };

  const approve = async () => {
    runId.current += 1;
    const id = runId.current;
    const live = () => id === runId.current;
    setWaiting(false);
    mark(NODE.HUMAN, 'done', 'Approved');
    setLit((all) => [...all, 4]);
    await movePacket(4, live);
    if (!live()) return;
    select(NODE.REVIEW);
    mark(NODE.REVIEW, 'done', 'In review');
    setMessage('You approved it. The change is in PR review.');
  };

  const sendBack = async () => {
    runId.current += 1;
    const id = runId.current;
    const live = () => id === runId.current;
    setWaiting(false);
    setNodes((all) =>
      all.map((node, i) => {
        if (i === NODE.HUMAN) return { state: 'idle', label: 'Sent back' };
        return i > NODE.DEV ? { state: 'idle', label: 'Idle' } : node;
      })
    );
    setLit([0, 6]);
    await movePacket(6, live);
    if (live()) start({ revise: true });
  };

  return { nodes, lit, selected, message, waiting, pick, start, approve, sendBack };
};
