"use client";

import { useEffect, useState } from 'react';

const Smoke = () => (
  <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
    <div
      className="absolute bg-gradient-radial from-neutral-900/30 via-transparent to-transparent rounded-full -bottom-1/4 -left-1/4 w-1/2 h-1/2"
      style={{ animation: 'smoke-1 35s infinite' }}
    />
    <div
      className="absolute bg-gradient-radial from-neutral-800/20 via-transparent to-transparent rounded-full -top-1/4 -right-1/4 w-2/3 h-2/3"
      style={{ animation: 'smoke-2 45s infinite' }}
    />
  </div>
);

const Particles = ({ count = 50 }) => {
  const [particles, setParticles] = useState<number[]>([]);

  useEffect(() => {
    setParticles(Array.from({ length: count }));
  }, [count]);

  return (
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
      {particles.map((_, i) => {
        const style = {
          '--particle-drift': `${Math.random() * 200 - 100}px`,
          left: `${Math.random() * 100}%`,
          animation: `particle-rise ${10 + Math.random() * 20}s ${Math.random() * 20}s linear infinite, particle-glow 3s ease-in-out infinite alternate`,
          width: `${1 + Math.random() * 3}px`,
          height: `${1 + Math.random() * 3}px`,
        } as React.CSSProperties;

        return (
          <div
            key={i}
            className="absolute bottom-0 bg-primary rounded-full opacity-70"
            style={style}
          />
        );
      })}
    </div>
  );
};

export default function BackgroundEffects() {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10">
      <Smoke />
      <Particles />
    </div>
  );
}
