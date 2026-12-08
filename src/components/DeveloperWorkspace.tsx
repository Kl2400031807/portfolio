'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';

type WorkspaceTab = 'profile' | 'terminal';

interface TerminalEntry {
  id: number;
  command: string;
  result: string;
}

const INITIAL_ENTRIES: TerminalEntry[] = [
  {
    id: 1,
    command: 'whoami',
    result: 'datla-akshaya — 3rd year B.Tech CSE @ KL University (CGPA 9.48/10)',
  },
  {
    id: 2,
    command: 'cat focus.txt',
    result: 'Software Engineering, Full Stack Web, DSA, Cloud Infrastructure',
  },
];

const COMMANDS: Record<string, string> = {
  help: 'Available commands: whoami, edu, focus, status, clear',
  whoami: 'datla-akshaya — 3rd year B.Tech CSE @ KL University',
  edu: 'KL University | B.Tech CSE (2024–2028) | Current CGPA: 9.48/10',
  focus: 'Full Stack Development, Software Engineering, DSA, Cloud Computing',
  status: 'Open to Software Engineering & Full Stack Internship opportunities',
};

const LINE_NUMBERS = Array.from({ length: 14 }, (_, idx) => idx + 1);

export function DeveloperWorkspace() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('profile');
  const [introEntries, setIntroEntries] = useState<TerminalEntry[]>([]);
  const [liveCommand, setLiveCommand] = useState('');
  const [introDone, setIntroDone] = useState(false);
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [showHint, setShowHint] = useState(true);
  const nextIdRef = useRef(INITIAL_ENTRIES.length + 1);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const outputRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeTab !== 'terminal' || introDone) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setIntroEntries(INITIAL_ENTRIES);
      setLiveCommand('');
      setIntroDone(true);
      return;
    }

    let cancelled = false;
    let entryIndex = introEntries.length;
    let charIndex = 0;
    let timer = 0;

    const tick = () => {
      if (cancelled) return;
      const entry = INITIAL_ENTRIES[entryIndex];
      if (!entry) {
        setLiveCommand('');
        setIntroDone(true);
        return;
      }

      if (charIndex <= entry.command.length) {
        setLiveCommand(entry.command.slice(0, charIndex));
        charIndex += 1;
        timer = window.setTimeout(tick, charIndex === 1 ? 220 : 42);
        return;
      }

      setIntroEntries((prev) => (prev.some((item) => item.id === entry.id) ? prev : [...prev, entry]));
      setLiveCommand('');
      entryIndex += 1;
      charIndex = 0;
      timer = window.setTimeout(tick, 340);
    };

    timer = window.setTimeout(tick, 160);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [activeTab, introDone, introEntries.length]);

  useEffect(() => {
    if (activeTab === 'terminal' && introDone) {
      inputRef.current?.focus();
    }
  }, [activeTab, introDone]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries]);

  function executeCommand(raw: string) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setEntries([]);
      setIntroEntries([]);
      setLiveCommand('');
      setShowHint(false);
      return;
    }

    const result = COMMANDS[cmd] ?? `Command not found: '${cmd}'. Try 'help'.`;
    const id = nextIdRef.current++;
    setEntries((prev) => [...prev, { id, command: cmd, result }]);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    executeCommand(inputValue);
    setInputValue('');
  }

  const isTerminal = activeTab === 'terminal';

  return (
    <aside className="hero-workspace" aria-label="Developer workspace inspector">
      <div className="workspace-frame">
        <div className="workspace-chrome">
          <div className="chrome-controls" aria-hidden="true">
            <span className="ctrl" />
            <span className="ctrl" />
            <span className="ctrl" />
          </div>

          <div className="workspace-tabs" role="tablist" aria-label="Workspace buffers">
            <button
              type="button"
              className={`ws-tab${!isTerminal ? ' is-active' : ''}`}
              role="tab"
              aria-selected={!isTerminal}
              aria-controls="panel-profile"
              id="tab-profile"
              onClick={() => setActiveTab('profile')}
            >
              akshaya.ts
            </button>
            <button
              type="button"
              className={`ws-tab${isTerminal ? ' is-active' : ''}`}
              role="tab"
              aria-selected={isTerminal}
              aria-controls="panel-terminal"
              id="tab-terminal"
              onClick={() => setActiveTab('terminal')}
            >
              zsh &mdash; session
            </button>
          </div>

          <span className="workspace-branch">main*</span>
        </div>

        <div
          className={`workspace-panel${!isTerminal ? ' is-active' : ''}`}
          id="panel-profile"
          role="tabpanel"
          aria-labelledby="tab-profile"
          hidden={isTerminal}
        >
          <div className="code-editor" aria-label="Developer profile specification in TypeScript">
            <div className="line-numbers" aria-hidden="true">
              {LINE_NUMBERS.map((num) => (
                <span key={num}>{num}</span>
              ))}
            </div>
            <pre className="code-block">
              <code>
                <span className="tok-kw">interface</span>{' '}
                <span className="tok-type">EngineerProfile</span> {'{\n'}
                {'  '}
                <span className="tok-prop">name</span>:{' '}
                <span className="tok-str">&apos;Datla Akshaya&apos;</span>;{'\n'}
                {'  '}
                <span className="tok-prop">degree</span>:{' '}
                <span className="tok-str">&apos;B.Tech CSE (2024–2028)&apos;</span>;{'\n'}
                {'  '}
                <span className="tok-prop">institution</span>:{' '}
                <span className="tok-str">&apos;KL University&apos;</span>;{'\n'}
                {'  '}
                <span className="tok-prop">cgpa</span>: <span className="tok-num">9.48</span>;{'\n'}
                {'  '}
                <span className="tok-prop">focus</span>: [{'\n'}
                {'    '}
                <span className="tok-str">&apos;Full Stack Engineering&apos;</span>,{'\n'}
                {'    '}
                <span className="tok-str">&apos;Data Structures &amp; Algorithms&apos;</span>,{'\n'}
                {'    '}
                <span className="tok-str">&apos;Cloud &amp; Scalable Systems&apos;</span>
                {'\n  '}];{'\n'}
                {'  '}
                <span className="tok-prop">availableForInternship</span>:{' '}
                <span className="tok-bool">true</span>;{'\n'}
                {'}'}
              </code>
            </pre>
          </div>
        </div>

        <div
          className={`workspace-panel${isTerminal ? ' is-active' : ''}`}
          id="panel-terminal"
          role="tabpanel"
          aria-labelledby="tab-terminal"
          hidden={!isTerminal}
        >
          <div className="terminal-body">
            <div className="terminal-output" ref={outputRef} aria-live={introDone ? 'polite' : 'off'}>
              {introEntries.map((entry) => (
                <div key={entry.id}>
                  <p className="term-line">
                    <span className="term-prompt">akshaya@klu:~$</span>
                    {entry.command}
                  </p>
                  <p className="term-result">{entry.result}</p>
                </div>
              ))}
              {!introDone && liveCommand ? (
                <p className="term-line">
                  <span className="term-prompt">akshaya@klu:~$</span>
                  {liveCommand}
                  <span className="term-caret" aria-hidden="true" />
                </p>
              ) : null}
              {entries.map((entry) => (
                <div key={entry.id}>
                  <p className="term-line">
                    <span className="term-prompt">akshaya@klu:~$</span>
                    {entry.command}
                  </p>
                  <p className="term-result">{entry.result}</p>
                </div>
              ))}
              {introDone && showHint ? (
                <p className="term-hint">
                  Type{' '}
                  <button
                    type="button"
                    className="inline-cmd"
                    onClick={() => executeCommand('help')}
                  >
                    help
                  </button>
                  ,{' '}
                  <button
                    type="button"
                    className="inline-cmd"
                    onClick={() => executeCommand('edu')}
                  >
                    edu
                  </button>
                  ,{' '}
                  <button
                    type="button"
                    className="inline-cmd"
                    onClick={() => executeCommand('status')}
                  >
                    status
                  </button>
                  , or{' '}
                  <button
                    type="button"
                    className="inline-cmd"
                    onClick={() => executeCommand('clear')}
                  >
                    clear
                  </button>
                  .
                </p>
              ) : null}
            </div>

            <form className="terminal-input-row" onSubmit={handleSubmit} autoComplete="off">
              <label htmlFor="terminal-cmd" className="term-prompt">
                akshaya@klu:~$
              </label>
              <input
                ref={inputRef}
                id="terminal-cmd"
                type="text"
                className="terminal-input"
                placeholder={introDone ? 'enter command (help)' : 'starting session...'}
                spellCheck={false}
                disabled={!introDone}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
            </form>
          </div>
        </div>

        <div className="workspace-statusbar">
          <span>UTF-8</span>
          <span>{isTerminal ? 'zsh' : 'TypeScript'}</span>
          <span className="statusbar-right">{isTerminal ? 'interactive' : 'Ln 14, Col 1'}</span>
        </div>
      </div>
    </aside>
  );
}
