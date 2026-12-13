import { useEffect, useState } from "react";
import { motion } from "motion/react";

type Tilt = { x: number; y: number; intensity: number };

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function useTilt(): Tilt {
  const [tilt, setTilt] = useState<Tilt>({ x: 0, y: 0, intensity: 0 });

  useEffect(() => {
    let source = 'mouse' as 'mouse' | 'gyro';
    let raf = 0;
    let target: Tilt = { x: 0, y: 0, intensity: 0 };

    const loop = () => {
      setTilt((prev) => {
        const k = 0.18;
        return {
          x: prev.x + (target.x - prev.x) * k,
          y: prev.y + (target.y - prev.y) * k,
          intensity: prev.intensity + (target.intensity - prev.intensity) * k,
        };
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onGyro = (e: DeviceOrientationEvent) => {
      if (source === 'mouse') return;
      source = 'gyro';
      const beta = e.beta ?? 0;
      const gamma = e.gamma ?? 0;
      const x = clamp(gamma / 45, -1, 1);
      const y = clamp((beta - 45) / 45, -1, 1);
      const intensity = clamp(Math.hypot(x, y) * 1.1, 0, 1);
      target = { x, y, intensity };
    };

    const onMouse = (e: MouseEvent) => {
      if (source === 'gyro') return;
      source = 'mouse';
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      target = { x, y, intensity: clamp(Math.hypot(x, y) * 1.2, 0, 1) };
    };

    window.addEventListener('deviceorientation', onGyro);
    window.addEventListener('mousemove', onMouse);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('deviceorientation', onGyro);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  return tilt;
}

export default function TiltGoldGlow({ className }: { className?: string }) {
  const { x, y, intensity } = useTilt();

  const glowLeft = 15 + (x * 0.5 + 0.5) * 70;
  const glowTop = 15 + (y * 0.5 + 0.5) * 70;

  return (
    <motion.div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ''}`}
      animate={{ opacity: 0.12 + intensity * 0.88 }}
      transition={{ duration: 0.25 }}
    >
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '72%',
          height: '72%',
          background:
            'radial-gradient(circle, rgba(255,215,0,0.75) 0%, rgba(255,200,80,0.35) 45%, rgba(255,215,0,0) 72%)',
          filter: 'blur(22px)',
          mixBlendMode: 'screen',
        }}
        animate={{
          left: `${glowLeft}%`,
          top: `${glowTop}%`,
          x: '-50%',
          y: '-50%',
          scale: 0.7 + intensity * 0.6,
        }}
        transition={{ type: 'spring', stiffness: 60, damping: 16 }}
      />
    </motion.div>
  );
}