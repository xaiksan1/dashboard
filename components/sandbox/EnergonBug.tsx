'use client';

import React, { useState, useEffect, useRef } from 'react';

const GRID_SIZE = 16;
const CELL_SIZE = 28;

interface Gate {
  x: number;
  y: number;
  vertical: boolean;
}

interface CodeWall {
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
}

const EnergonBug = ({ sourceCode }: { sourceCode?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [level, setLevel] = useState(1);
  const [philosophy, setPhilosophy] = useState('');

  const player = useRef({ x: 1, y: 1, dir: 'STOP', speed: 0.15 });
  const [gates, setGates] = useState<Gate[]>([
    { x: 3, y: 3, vertical: true },
    { x: 7, y: 5, vertical: false },
    { x: 11, y: 10, vertical: true },
    { x: 5, y: 12, vertical: false },
  ]);

  const [codeWalls, setCodeWalls] = useState<CodeWall[]>([]);
  const pelletsRef = useRef<Set<string>>(new Set());
  const gateCounterRef = useRef(0);

  // Hofstadter Strange Loop references
  const hofstadterQuotes = [
    '🔄 "Strange Loops" - A Strange Loop is a cyclic process that returns to its origin.',
    '🎭 "Tangled Hierarchies" - The pattern unfolds in strange ways.',
    '∞ "Self-Reference" - The map is not the territory, but the bug knows the maze.',
    '🧠 "Consciousness emerges from loops" - Play to understand.',
    '🕳️ "Recursive Deep Structures" - The code contains itself.',
  ];

  // Big Bang Theory Sheldon references
  const sheldonReferences = [
    '🛎️ BAZINGA! - You collected 50 Energon!',
    '🧪 "The electron walks into a bar..." - Wrong algorithm.',
    '📡 "Per my last email to the Energon Council...',
    '🎓 "I have an IQ of 187..." - But still died to a ghost.',
    '🔬 "Scissors cuts paper, paper covers rock..." - Portal beats gate.',
  ];

  // Parse source code into maze walls
  useEffect(() => {
    if (sourceCode) {
      const lines = sourceCode.split('\n');
      const walls: CodeWall[] = [];

      lines.forEach((line, idx) => {
        const indent = (line.match(/^\s*/)?.[0]?.length || 0) / 2;
        if (line.trim().length > 0 && indent > 0) {
          walls.push({
            x: Math.min(Math.floor(indent), GRID_SIZE - 2),
            y: Math.min(idx, GRID_SIZE - 2),
            width: Math.max(2, line.trim().length / 5),
            height: 1,
            text: line.trim().substring(0, 20),
          });
        }
      });

      setCodeWalls(walls);
      setPhilosophy(hofstadterQuotes[Math.floor(Math.random() * hofstadterQuotes.length)]);
    }
  }, [sourceCode]);

  // Initialize pellets
  useEffect(() => {
    const pellets = new Set<string>();
    for (let x = 1; x < GRID_SIZE - 1; x++) {
      for (let y = 1; y < GRID_SIZE - 1; y++) {
        pellets.add(`${x},${y}`);
      }
    }
    pelletsRef.current = pellets;
  }, []);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)) {
        player.current.dir = key.replace('Arrow', '').toUpperCase();
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const update = () => {
      if (gameOver) return;

      let nextX = player.current.x;
      let nextY = player.current.y;

      const step = player.current.speed;

      if (player.current.dir === 'UP') nextY -= step;
      if (player.current.dir === 'DOWN') nextY += step;
      if (player.current.dir === 'LEFT') nextX -= step;
      if (player.current.dir === 'RIGHT') nextX += step;

      // Boundary check
      if (nextX > 0 && nextX < GRID_SIZE - 1 && nextY > 0 && nextY < GRID_SIZE - 1) {
        // Collision with code walls
        const collision = codeWalls.some(
          (wall) =>
            nextX >= wall.x &&
            nextX < wall.x + wall.width &&
            nextY >= wall.y &&
            nextY < wall.y + wall.height
        );

        if (!collision) {
          player.current.x = nextX;
          player.current.y = nextY;
        }
      }

      // Collect pellets
      const pelletKey = `${Math.round(player.current.x)},${Math.round(player.current.y)}`;
      if (pelletsRef.current.has(pelletKey)) {
        pelletsRef.current.delete(pelletKey);
        setScore((s) => s + 10);

        // Sheldon easter egg
        if ((score + 10) % 50 === 0) {
          setPhilosophy(sheldonReferences[Math.floor(Math.random() * sheldonReferences.length)]);
        }
      }

      // Gate rotation (Hofstadter self-reference)
      gateCounterRef.current++;
      if (gateCounterRef.current > 120) {
        setGates((prevGates) =>
          prevGates.map((g) => ({
            ...g,
            vertical: !g.vertical,
          }))
        );
        gateCounterRef.current = 0;
      }

      // Level progression
      if (pelletsRef.current.size === 0) {
        setLevel((l) => l + 1);
        setScore((s) => s + 500);
        player.current.speed += 0.05;
        pelletsRef.current.clear();
        for (let x = 1; x < GRID_SIZE - 1; x++) {
          for (let y = 1; y < GRID_SIZE - 1; y++) {
            pelletsRef.current.add(`${x},${y}`);
          }
        }
      }
    };

    const draw = () => {
      // Background (Obsidian)
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, GRID_SIZE * CELL_SIZE, GRID_SIZE * CELL_SIZE);

      // Grid
      ctx.strokeStyle = '#D4AF3715';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * CELL_SIZE, 0);
        ctx.lineTo(i * CELL_SIZE, GRID_SIZE * CELL_SIZE);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i * CELL_SIZE);
        ctx.lineTo(GRID_SIZE * CELL_SIZE, i * CELL_SIZE);
        ctx.stroke();
      }

      // Code walls (semi-transparent)
      ctx.fillStyle = '#D4AF3730';
      codeWalls.forEach((wall) => {
        ctx.fillRect(
          wall.x * CELL_SIZE,
          wall.y * CELL_SIZE,
          wall.width * CELL_SIZE,
          wall.height * CELL_SIZE
        );
      });

      // Gates (turnstiles - Gold Anubis)
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 3;
      gates.forEach((gate) => {
        const gx = gate.x * CELL_SIZE;
        const gy = gate.y * CELL_SIZE;
        ctx.beginPath();
        if (gate.vertical) {
          ctx.moveTo(gx + CELL_SIZE / 2, gy);
          ctx.lineTo(gx + CELL_SIZE / 2, gy + CELL_SIZE);
        } else {
          ctx.moveTo(gx, gy + CELL_SIZE / 2);
          ctx.lineTo(gx + CELL_SIZE, gy + CELL_SIZE / 2);
        }
        ctx.stroke();
      });

      // Pellets
      ctx.fillStyle = '#00FFFF';
      pelletsRef.current.forEach((key) => {
        const [x, y] = key.split(',').map(Number);
        ctx.fillRect(x * CELL_SIZE + 10, y * CELL_SIZE + 10, 8, 8);
      });

      // Player (The Bug - Cyan neon)
      ctx.fillStyle = '#00FFFF';
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#00FFFF';
      ctx.beginPath();
      ctx.arc(
        player.current.x * CELL_SIZE + CELL_SIZE / 2,
        player.current.y * CELL_SIZE + CELL_SIZE / 2,
        10,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    const gameLoop = () => {
      update();
      draw();
      animationFrameId = window.requestAnimationFrame(gameLoop);
    };

    gameLoop();
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [gameOver, codeWalls, score]);

  return (
    <div className="flex flex-col items-center bg-black p-6 rounded-lg border-2 border-[#D4AF37] shadow-lg shadow-[#D4AF37]/20">
      <div className="flex justify-between w-full mb-2 font-mono text-[#D4AF37] text-sm">
        <span>ENERGON: {score}</span>
        <span>LVL: {level}</span>
        <span className="animate-pulse text-cyan-400">COLECO_82</span>
      </div>

      {philosophy && (
        <div className="w-full mb-3 p-2 bg-[#050505] border border-cyan-500/30 rounded text-xs text-cyan-300 font-mono">
          {philosophy}
        </div>
      )}

      <canvas
        ref={canvasRef}
        width={GRID_SIZE * CELL_SIZE}
        height={GRID_SIZE * CELL_SIZE}
        className="border-2 border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.3)] rounded"
      />

      <div className="mt-4 text-center">
        <p className="text-[10px] text-gray-500 uppercase tracking-tighter">
          ↑ ↓ ← → Navigate | Collect Energon | Close Gates
        </p>
        <p className="text-[9px] text-gray-600 mt-1">
          "Hofstadter's Strange Loops in 8-bit. Penny-wise, gigabyte-foolish."
        </p>
      </div>
    </div>
  );
};

export default EnergonBug;
