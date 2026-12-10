import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  Maximize2,
  Minimize2,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  X
} from 'lucide-react';
import { useSiteConfig } from '../../context/SiteContext';

interface TerminalPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

interface LogLine {
  id: string;
  type: 'prompt' | 'output' | 'success' | 'accent' | 'ascii' | 'link' | 'error';
  text: string;
  href?: string;
}

const COMMANDS = [
  'help',
  'whoami',
  'about',
  'skills',
  'projects',
  'certs',
  'experience',
  'neofetch',
  'contact',
  'pacman',
  'hack',
  'clear'
];

// 13x17 Pac-Man Cyber Maze (1 = wall, 0 = dot, 2 = empty)
const INITIAL_MAZE = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 1, 0, 0, 2, 0, 0, 1, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 0, 1, 1, 0, 2, 0, 1, 1, 0, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1],
  [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
  [1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1],
  [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
];

const HACK_CODES = ['4F9A', '7C2E', '9B1D', '3E8F', '5A4C', '8D6B'];

export const TerminalPalette: React.FC<TerminalPaletteProps> = ({ isOpen, onClose }) => {
  const { config } = useSiteConfig();
  const [input, setInput] = useState('');
  const [isMaximized, setIsMaximized] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [mode, setMode] = useState<'shell' | 'pacman' | 'hack'>('shell');

  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const lineCounter = useRef(10);
  const nextId = () => {
    lineCounter.current += 1;
    return `line-${lineCounter.current}`;
  };

  const [logs, setLogs] = useState<LogLine[]>([
    {
      id: 'init-1',
      type: 'accent',
      text: 'Parrot Security OS 6.1 (Lorikeet) · tty1 — Harshal Rokde Portfolio Shell'
    },
    {
      id: 'init-2',
      type: 'output',
      text: 'Type "help" for commands, "neofetch" for system info, or "pacman" / "hack" to play!'
    }
  ]);

  // Pac-Man Game State
  const [maze, setMaze] = useState<number[][]>(() => INITIAL_MAZE.map((r) => [...r]));
  const [player, setPlayer] = useState({ x: 8, y: 9 });
  const [ghosts, setGhosts] = useState([
    { x: 8, y: 5 },
    { x: 1, y: 1 }
  ]);
  const [score, setScore] = useState(0);
  const [pacStatus, setPacStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  // Hack Cipher Breaker State
  const [targetCode, setTargetCode] = useState('4F9A');
  const [hackAttempts, setHackAttempts] = useState<
    { guess: string; exact: number; misplaced: number }[]
  >([]);
  const [hackGuess, setHackGuess] = useState('');
  const [hackResult, setHackResult] = useState<'playing' | 'won' | 'lost'>('playing');

  useEffect(() => {
    if (isOpen && mode === 'shell') {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen, mode]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const startPacman = useCallback(() => {
    setMaze(INITIAL_MAZE.map((r) => [...r]));
    setPlayer({ x: 8, y: 9 });
    setGhosts([
      { x: 8, y: 5 },
      { x: 1, y: 1 }
    ]);
    setScore(0);
    setPacStatus('playing');
    setMode('pacman');
  }, []);

  const startHackGame = useCallback(() => {
    const picked = HACK_CODES[Math.floor(Math.random() * HACK_CODES.length)];
    setTargetCode(picked);
    setHackAttempts([]);
    setHackGuess('');
    setHackResult('playing');
    setMode('hack');
  }, []);

  const movePlayer = useCallback(
    (dx: number, dy: number) => {
      if (mode !== 'pacman' || pacStatus !== 'playing') return;

      setPlayer((prev) => {
        const nx = prev.x + dx;
        const ny = prev.y + dy;
        if (
          ny < 0 ||
          ny >= maze.length ||
          nx < 0 ||
          nx >= maze[0].length ||
          maze[ny][nx] === 1
        ) {
          return prev;
        }

        // Eat packet dot
        if (maze[ny][nx] === 0) {
          setMaze((m) => {
            const copy = m.map((r) => [...r]);
            copy[ny][nx] = 2;
            const remaining = copy.flat().filter((c) => c === 0).length;
            if (remaining === 0) setPacStatus('won');
            return copy;
          });
          setScore((s) => s + 10);
        }

        if (ghosts.some((g) => g.x === nx && g.y === ny)) {
          setPacStatus('lost');
        }

        return { x: nx, y: ny };
      });
    },
    [mode, pacStatus, maze, ghosts]
  );

  // Move firewall ghosts periodically during pacman
  useEffect(() => {
    if (!isOpen || mode !== 'pacman' || pacStatus !== 'playing') return;
    const timer = setInterval(() => {
      setGhosts((prevGhosts) =>
        prevGhosts.map((g) => {
          const dirs = [
            { dx: 1, dy: 0 },
            { dx: -1, dy: 0 },
            { dx: 0, dy: 1 },
            { dx: 0, dy: -1 }
          ].filter((d) => {
            const nx = g.x + d.dx;
            const ny = g.y + d.dy;
            return (
              ny >= 0 &&
              ny < maze.length &&
              nx >= 0 &&
              nx < maze[0].length &&
              maze[ny][nx] !== 1
            );
          });
          if (dirs.length === 0) return g;
          // Slight bias toward player
          dirs.sort((a, b) => {
            const da = Math.hypot(g.x + a.dx - player.x, g.y + a.dy - player.y);
            const db = Math.hypot(g.x + b.dx - player.x, g.y + b.dy - player.y);
            return da - db;
          });
          const pick = Math.random() < 0.65 ? dirs[0] : dirs[Math.floor(Math.random() * dirs.length)];
          const next = { x: g.x + pick.dx, y: g.y + pick.dy };
          if (next.x === player.x && next.y === player.y) {
            setPacStatus('lost');
          }
          return next;
        })
      );
    }, 480);
    return () => clearInterval(timer);
  }, [isOpen, mode, pacStatus, maze, player]);

  // Global keyboard handler for modal & pacman
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (mode === 'pacman') {
        if (e.key === 'Escape' || e.key.toLowerCase() === 'q') {
          e.preventDefault();
          setMode('shell');
          return;
        }
        if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') {
          e.preventDefault();
          movePlayer(0, -1);
        } else if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') {
          e.preventDefault();
          movePlayer(0, 1);
        } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
          e.preventDefault();
          movePlayer(-1, 0);
        } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
          e.preventDefault();
          movePlayer(1, 0);
        }
      } else if (e.key === 'Escape') {
        if (mode !== 'shell') {
          setMode('shell');
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, mode, movePlayer, onClose]);

  const navigateTo = (hash: string) => {
    onClose();
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) return;

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);

    if (cmd === 'clear') {
      setLogs([]);
      setInput('');
      return;
    }

    const newLines: LogLine[] = [
      { id: nextId(), type: 'prompt', text: `┌─[harshal@parrot]─[~]\n└──╼ $ ${trimmed}` }
    ];

    switch (cmd) {
      case 'help':
        newLines.push(
          { id: nextId(), type: 'accent', text: 'Parrot OS Shell Commands:' },
          { id: nextId(), type: 'output', text: '  whoami / about  — Bio, B.Tech CSE (SRPCE Nagpur) & security focus' },
          { id: nextId(), type: 'output', text: '  skills          — WAPT, SOC/SIEM (Splunk, Wazuh), Networking & Dev' },
          { id: nextId(), type: 'output', text: '  projects        — NetGuard AI (SIH 2026), Space Sim (HYPERTHON), Lab' },
          { id: nextId(), type: 'output', text: '  certs           — ASD Academy, AWS, NPTEL, Tata IAM & Hackathons' },
          { id: nextId(), type: 'output', text: '  experience      — GeeksforGeeks Campus Mantri leadership' },
          { id: nextId(), type: 'output', text: '  neofetch        — Parrot Security OS ASCII & system specs' },
          { id: nextId(), type: 'output', text: '  contact         — Email, GitHub, LinkedIn, LeetCode & YouTube' },
          { id: nextId(), type: 'success', text: '  pacman          — Play interactive Packet-Man maze game' },
          { id: nextId(), type: 'success', text: '  hack            — Play Cipher Breaker root-access mini-game' },
          { id: nextId(), type: 'output', text: '  clear           — Clear terminal buffer' }
        );
        break;

      case 'whoami':
      case 'about':
        newLines.push(
          { id: nextId(), type: 'success', text: `${config.profile.name} — ${config.profile.title}` },
          { id: nextId(), type: 'output', text: `Education: B.Tech CSE (2025–2029) @ Smt. Radhikatai Pandav College of Engineering, Nagpur` },
          { id: nextId(), type: 'output', text: `Summary: ${config.profile.aboutBio}` },
          { id: nextId(), type: 'link', text: '→ Jump to About section', href: '#about' }
        );
        break;

      case 'skills':
        config.skills.forEach((s) => {
          newLines.push({
            id: nextId(),
            type: 'output',
            text: `[${s.category}] ${s.items.join(' · ')}`
          });
        });
        newLines.push({ id: nextId(), type: 'link', text: '→ Jump to Skills section', href: '#skills' });
        break;

      case 'projects':
        config.projects.forEach((p) => {
          newLines.push({
            id: nextId(),
            type: 'accent',
            text: `• ${p.title} (${p.award || p.period}) — ${p.subtitle}`
          });
          newLines.push({ id: nextId(), type: 'output', text: `  ${p.description}` });
        });
        newLines.push({ id: nextId(), type: 'link', text: '→ Jump to Portfolio', href: '#projects' });
        break;

      case 'certs':
        config.credentials.forEach((c) => {
          newLines.push({
            id: nextId(),
            type: 'output',
            text: `• [${c.category}] ${c.title} — ${c.issuer} (${c.score || c.date})`
          });
        });
        newLines.push({ id: nextId(), type: 'link', text: '→ Jump to Certificates', href: '#credentials' });
        break;

      case 'experience':
        config.experience.forEach((e) => {
          newLines.push({
            id: nextId(),
            type: 'success',
            text: `${e.role} @ ${e.company} (${e.period})`
          });
          e.points.forEach((pt) => {
            newLines.push({ id: nextId(), type: 'output', text: `  - ${pt}` });
          });
        });
        newLines.push({ id: nextId(), type: 'link', text: '→ Jump to Experience', href: '#experience' });
        break;

      case 'neofetch':
        newLines.push(
          { id: nextId(), type: 'ascii', text: '       _..----.._        harshal@parrot' },
          { id: nextId(), type: 'ascii', text: '     ."  .--.    ".      ----------------' },
          { id: nextId(), type: 'ascii', text: '    /   /    \\     \\     OS: Parrot Security OS 6.1' },
          { id: nextId(), type: 'ascii', text: '   |   |  ()  |     |    Host: Harshal Rokde' },
          { id: nextId(), type: 'ascii', text: '   |    \\    /     /     Role: Cybersecurity & WAPT Learner' },
          { id: nextId(), type: 'ascii', text: '    \\    "--"   _."      Location: Nagpur, Maharashtra, IN' },
          { id: nextId(), type: 'ascii', text: '     ".______.-"         Uptime: 2nd Year B.Tech CSE' },
          { id: nextId(), type: 'ascii', text: '        \\ \\              Shell: zsh / Parrot Terminal' },
          { id: nextId(), type: 'ascii', text: '         \\_\\             Focus: WAPT · SOC · Network Audit' }
        );
        break;

      case 'contact':
        if (config.profile.email) {
          navigator.clipboard?.writeText(config.profile.email);
        }
        newLines.push(
          { id: nextId(), type: 'success', text: `Email (copied): ${config.profile.email}` },
          { id: nextId(), type: 'output', text: `Phone:    ${config.profile.phone}` },
          { id: nextId(), type: 'output', text: `GitHub:   ${config.socials.github}` },
          { id: nextId(), type: 'output', text: `LinkedIn: ${config.socials.linkedin}` },
          { id: nextId(), type: 'output', text: `LeetCode: ${config.socials.leetcode}` },
          { id: nextId(), type: 'output', text: `YouTube:  ${config.socials.youtube}` },
          { id: nextId(), type: 'link', text: '→ Jump to Contact section', href: '#connect' }
        );
        break;

      case 'pacman':
        setLogs((prev) => [...prev, ...newLines]);
        setInput('');
        startPacman();
        return;

      case 'hack':
        setLogs((prev) => [...prev, ...newLines]);
        setInput('');
        startHackGame();
        return;

      default:
        newLines.push({
          id: nextId(),
          type: 'error',
          text: `bash: ${cmd}: command not found. Type "help" for available commands.`
        });
    }

    setLogs((prev) => [...prev, ...newLines]);
    setInput('');
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = COMMANDS.find((c) => c.startsWith(val));
      if (match) setInput(match);
    }
  };

  const handleHackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const guess = hackGuess.trim().toUpperCase();
    if (guess.length !== 4 || hackResult !== 'playing') return;

    let exact = 0;
    let misplaced = 0;
    const targetArr = targetCode.split('');
    const guessArr = guess.split('');
    const usedTarget = [false, false, false, false];
    const usedGuess = [false, false, false, false];

    for (let i = 0; i < 4; i++) {
      if (guessArr[i] === targetArr[i]) {
        exact++;
        usedTarget[i] = true;
        usedGuess[i] = true;
      }
    }
    for (let i = 0; i < 4; i++) {
      if (usedGuess[i]) continue;
      for (let j = 0; j < 4; j++) {
        if (!usedTarget[j] && guessArr[i] === targetArr[j]) {
          misplaced++;
          usedTarget[j] = true;
          break;
        }
      }
    }

    const nextAttempts = [...hackAttempts, { guess, exact, misplaced }];
    setHackAttempts(nextAttempts);
    setHackGuess('');

    if (exact === 4) {
      setHackResult('won');
    } else if (nextAttempts.length >= 6) {
      setHackResult('lost');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Parrot OS Interactive Terminal"
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md"
        >
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            className={`relative z-10 flex flex-col rounded-2xl bg-[#070B12] border border-[#22C55E]/40 shadow-2xl shadow-[#00FF66]/10 overflow-hidden font-mono transition-all ${
              isMaximized ? 'w-[96vw] h-[92vh]' : 'w-full max-w-4xl h-[80vh]'
            }`}
          >
            {/* Parrot OS Traffic-Light Chrome */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0D131F] border-b border-slate-800 shrink-0">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-3 h-3 rounded-full bg-rose-500 hover:bg-rose-400 transition-colors"
                    aria-label="Close terminal"
                  />
                  <button
                    type="button"
                    onClick={() => setIsMaximized(false)}
                    className="w-3 h-3 rounded-full bg-amber-400 hover:bg-amber-300 transition-colors"
                    aria-label="Restore terminal size"
                  />
                  <button
                    type="button"
                    onClick={() => setIsMaximized((m) => !m)}
                    className="w-3 h-3 rounded-full bg-[#22C55E] hover:bg-emerald-400 transition-colors"
                    aria-label="Toggle maximize terminal"
                  />
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <Terminal className="w-3.5 h-3.5 text-[#00FF66]" />
                  <span>harshal@parrot: ~</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsMaximized((m) => !m)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                  aria-label="Resize terminal"
                >
                  {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Command Bar */}
            {mode === 'shell' && (
              <div className="flex flex-wrap gap-1.5 px-4 py-2 bg-[#0A0F1A] border-b border-slate-800/80 shrink-0">
                {['help', 'whoami', 'neofetch', 'projects', 'certs', 'skills', 'pacman', 'hack', 'clear'].map(
                  (cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => runCommand(cmd)}
                      className={`px-2.5 py-1 rounded text-[11px] border transition-colors ${
                        cmd === 'pacman' || cmd === 'hack'
                          ? 'bg-emerald-950/60 border-[#22C55E]/40 text-[#00FF66] hover:bg-emerald-900/60'
                          : 'bg-slate-900 border-slate-800 text-cyan-300 hover:border-[#22C55E]/50 hover:text-white'
                      }`}
                    >
                      {cmd}
                    </button>
                  )
                )}
              </div>
            )}

            {/* Main Viewport */}
            {mode === 'shell' && (
              <>
                <div
                  onClick={() => inputRef.current?.focus()}
                  className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-1.5 text-xs sm:text-sm cursor-text"
                >
                  {logs.map((line) => {
                    if (line.type === 'link' && line.href) {
                      return (
                        <button
                          key={line.id}
                          type="button"
                          onClick={() => navigateTo(line.href!)}
                          className="block text-left text-cyan-400 hover:text-[#00FF66] underline underline-offset-4 pt-1"
                        >
                          {line.text}
                        </button>
                      );
                    }
                    return (
                      <pre
                        key={line.id}
                        className={`whitespace-pre-wrap break-words font-mono ${
                          line.type === 'prompt'
                            ? 'text-[#00FF66] pt-2'
                            : line.type === 'success'
                            ? 'text-[#22C55E]'
                            : line.type === 'accent'
                            ? 'text-cyan-300 font-semibold'
                            : line.type === 'ascii'
                            ? 'text-[#00FF66] leading-tight'
                            : line.type === 'error'
                            ? 'text-rose-400'
                            : 'text-slate-300'
                        }`}
                      >
                        {line.text}
                      </pre>
                    );
                  })}
                  <div ref={endRef} />
                </div>

                {/* Parrot OS Dual-Line Prompt Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runCommand(input);
                  }}
                  className="px-4 py-3 bg-[#0A0F1A] border-t border-slate-800 shrink-0"
                >
                  <div className="text-[11px] sm:text-xs text-[#22C55E] leading-tight">
                    ┌─[<span className="text-cyan-400">harshal@parrot</span>]─[<span className="text-white">~</span>]
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs sm:text-sm text-[#22C55E]">└──╼ $</span>
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleInputKeyDown}
                      placeholder="Type command (Tab to autocomplete, ↑/↓ history)..."
                      className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none"
                    />
                  </div>
                </form>
              </>
            )}

            {/* PLAYABLE GAME 1: PACKET-MAN (ASCII/GRID PAC-MAN) */}
            {mode === 'pacman' && (
              <div className="flex-1 flex flex-col items-center justify-between p-4 sm:p-6 overflow-y-auto bg-[#05080F]">
                <div className="w-full flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-4">
                    <span className="text-[#00FF66] font-bold">PACKET-MAN v1.0</span>
                    <span className="text-cyan-400">SCORE: {score}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 hidden sm:inline">WASD / Arrows · Q to Exit</span>
                    <button
                      type="button"
                      onClick={() => setMode('shell')}
                      className="px-2.5 py-1 rounded bg-slate-800 text-slate-200 hover:bg-slate-700"
                    >
                      Exit (Q)
                    </button>
                  </div>
                </div>

                {/* Maze Grid */}
                <div className="my-3 p-3 rounded-xl bg-[#090D16] border border-[#22C55E]/30 select-none">
                  {maze.map((row, y) => (
                    <div key={y} className="flex">
                      {row.map((cell, x) => {
                        const isPlayer = player.x === x && player.y === y;
                        const isGhost = ghosts.some((g) => g.x === x && g.y === y);
                        return (
                          <span
                            key={x}
                            className={`w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center text-xs sm:text-sm font-bold ${
                              cell === 1
                                ? 'bg-indigo-950/90 text-indigo-500 border border-indigo-800/30'
                                : ''
                            }`}
                          >
                            {isPlayer ? (
                              <span className="text-amber-400">C</span>
                            ) : isGhost ? (
                              <span className="text-rose-500">G</span>
                            ) : cell === 0 ? (
                              <span className="text-[#00FF66]">·</span>
                            ) : (
                              ' '
                            )}
                          </span>
                        );
                      })}
                    </div>
                  ))}
                </div>

                {pacStatus !== 'playing' && (
                  <div className="text-center space-y-2 my-2">
                    <p
                      className={`text-sm font-bold ${
                        pacStatus === 'won' ? 'text-[#00FF66]' : 'text-rose-400'
                      }`}
                    >
                      {pacStatus === 'won'
                        ? `NETWORK CLEARED! Final Score: ${score}`
                        : `CAUGHT BY FIREWALL GHOST! Score: ${score}`}
                    </p>
                    <button
                      type="button"
                      onClick={startPacman}
                      className="px-4 py-1.5 rounded-lg bg-[#22C55E] text-slate-950 font-bold text-xs"
                    >
                      Play Again
                    </button>
                  </div>
                )}

                {/* Touch D-Pad Controls for Mobile */}
                <div className="grid grid-cols-3 gap-1.5 w-36 pt-2">
                  <div />
                  <button
                    type="button"
                    onClick={() => movePlayer(0, -1)}
                    className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex justify-center"
                    aria-label="Move Up"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <div />
                  <button
                    type="button"
                    onClick={() => movePlayer(-1, 0)}
                    className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex justify-center"
                    aria-label="Move Left"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => movePlayer(0, 1)}
                    className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex justify-center"
                    aria-label="Move Down"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => movePlayer(1, 0)}
                    className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex justify-center"
                    aria-label="Move Right"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* PLAYABLE GAME 2: CIPHER BREAKER (HACK MINI-GAME) */}
            {mode === 'hack' && (
              <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 overflow-y-auto bg-[#05080F]">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <p className="text-[#00FF66] font-bold text-sm">
                        CIPHER BREAKER · ROOT ACCESS CHALLENGE
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Crack the 4-char hex passphrase (from: {HACK_CODES.join(', ')}) in 6 attempts.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMode('shell')}
                      className="px-2.5 py-1 rounded bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs"
                    >
                      Exit
                    </button>
                  </div>

                  {/* Quick Candidate Buttons */}
                  <div className="flex flex-wrap gap-2">
                    {HACK_CODES.map((code) => (
                      <button
                        key={code}
                        type="button"
                        disabled={hackResult !== 'playing'}
                        onClick={() => setHackGuess(code)}
                        className="px-3 py-1.5 rounded bg-slate-900 border border-slate-700 hover:border-[#00FF66] text-xs text-cyan-300"
                      >
                        {code}
                      </button>
                    ))}
                  </div>

                  {/* Attempt History */}
                  <div className="space-y-1.5 text-xs">
                    {hackAttempts.map((a, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-slate-300">
                        <span className="text-slate-500">[{idx + 1}/6]</span>
                        <span className="text-white font-bold">{a.guess}</span>
                        <span className="text-[#00FF66]">{a.exact} exact</span>
                        <span className="text-amber-400">{a.misplaced} misplaced</span>
                      </div>
                    ))}
                  </div>

                  {hackResult === 'won' && (
                    <div className="p-4 rounded-xl bg-emerald-950/50 border border-[#22C55E]/50 text-xs space-y-1">
                      <p className="text-[#00FF66] font-bold">ACCESS GRANTED!</p>
                      <p className="text-cyan-300">FLAG&#123;parrot_root_access_granted&#125;</p>
                      <button
                        type="button"
                        onClick={startHackGame}
                        className="mt-2 px-3 py-1 rounded bg-[#22C55E] text-slate-950 font-bold"
                      >
                        New Target
                      </button>
                    </div>
                  )}

                  {hackResult === 'lost' && (
                    <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/40 text-xs space-y-1">
                      <p className="text-rose-400 font-bold">LOCKOUT TRIGGERED! Code was {targetCode}.</p>
                      <button
                        type="button"
                        onClick={startHackGame}
                        className="mt-2 px-3 py-1 rounded bg-rose-500 text-white font-bold"
                      >
                        Retry
                      </button>
                    </div>
                  )}
                </div>

                {hackResult === 'playing' && (
                  <form onSubmit={handleHackSubmit} className="flex items-center gap-2 pt-4 border-t border-slate-800">
                    <span className="text-xs text-[#22C55E]">ENTER_HEX &gt;</span>
                    <input
                      type="text"
                      maxLength={4}
                      value={hackGuess}
                      onChange={(e) => setHackGuess(e.target.value.toUpperCase())}
                      placeholder="4-CHAR HEX (e.g. 4F9A)"
                      className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00FF66]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#22C55E] text-slate-950 font-bold text-xs"
                    >
                      Crack
                    </button>
                  </form>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
