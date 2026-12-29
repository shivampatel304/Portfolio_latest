import { useEffect, useRef, useState } from "react";
import Crew from "./Crew";
import { reducedMotion } from "./motion";

// A replay of the coding agent harness fixing the example bug in its playground folder.
// Steps with `ask` wait for the visitor, as the real agent waits for the user.
const START = [
  { from: "You", text: "Fix the failing tests in playground." },
  { from: "Main", text: "One test file, one failing function. Solver, please fix add()." },
];
const EDIT = {
  from: "Solver",
  text: "I want to edit playground/math.js",
  diff: ["  return a - b;", "  return a + b;"],
  ask: "Apply this edit?",
};
const AFTER_EDIT = [
  { from: "Main", text: "Edit applied. Tester, please run the tests." },
  { from: "Tester", text: "I want to run a command", command: "node --test", ask: "Run this command?" },
];
const AFTER_RUN = [
  { from: "Tester", text: "Result: passed. 3 of 3 tests." },
  { from: "Reviewer", text: "I read the diff. Smallest sensible change, tests untouched. Verdict: approved." },
  { from: "Main", text: "Done. add() was subtracting, and now it adds.", end: true, all: true },
];
const REFUSED_EDIT = [
  { from: "Main", sad: true, text: "You refused the edit, so the file was not changed. The bug is still there.", end: true },
];
const REFUSED_RUN = [
  { from: "Main", sad: true, text: "You refused the command. The edit is in place, but I can't call it done without a passing test.", end: true },
];

const AGENTS = ["Main", "Solver", "Tester", "Reviewer"];

export default function AgentRun() {
  const [log, setLog] = useState([START[0]]);
  const [queue, setQueue] = useState([START[1], EDIT]);
  const logRef = useRef(null);
  const last = log[log.length - 1];
  const waiting = queue.length === 0 && last.ask;

  useEffect(() => {
    if (!queue.length) return;
    const id = setTimeout(() => {
      setLog((l) => [...l, queue[0]]);
      setQueue((q) => q.slice(1));
    }, reducedMotion() ? 0 : 900);
    return () => clearTimeout(id);
  }, [queue]);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [log]);

  const answer = (yes) => {
    const isEdit = last === EDIT;
    setLog((l) => [...l, { from: "You", text: yes ? "Yes" : "No" }]);
    if (isEdit) setQueue(yes ? AFTER_EDIT : REFUSED_EDIT);
    else setQueue(yes ? AFTER_RUN : REFUSED_RUN);
  };
  const restart = () => {
    setLog([START[0]]);
    setQueue([START[1], EDIT]);
  };

  const active = last.all ? AGENTS : [last.from];
  const mood = last.all ? "happy" : last.sad ? "sad" : "calm";

  return (
    <div className="stage">
    <Crew active={active} mood={mood} />
    <div className="run" role="group" aria-label="Replay of my coding agent fixing a bug">
      <ol className="run-agents" aria-hidden="true">
        {AGENTS.map((w) => (
          <li key={w} className={`${w.toLowerCase()} ${active.includes(w) ? "on" : ""}`}>{w}</li>
        ))}
      </ol>
      <div className="run-log" ref={logRef} aria-live="polite" tabIndex={0}>
        {log.map((m, i) => (
          <div key={i} className={`msg ${m.from.toLowerCase()}`}>
            <b>{m.from}</b>
            <div>
              <p>{m.text}</p>
              {m.diff && (
                <pre><del>{`- ${m.diff[0]}`}</del>{"\n"}<ins>{`+ ${m.diff[1]}`}</ins></pre>
              )}
              {m.command && <pre>{m.command}</pre>}
            </div>
          </div>
        ))}
      </div>
      <div className="run-bar">
        {waiting ? (
          <>
            <span>{last.ask}</span>
            <button className="yes" onClick={() => answer(true)}>Yes</button>
            <button onClick={() => answer(false)}>No</button>
          </>
        ) : last.end ? (
          <>
            <span>Run finished</span>
            <button onClick={restart}>Run it again</button>
          </>
        ) : (
          <span className="working">Working<i /><i /><i /></span>
        )}
      </div>
    </div>
    </div>
  );
}
