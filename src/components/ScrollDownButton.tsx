import { ChevronDown } from 'lucide-react';

interface ScrollDownButtonProps {
  targetId: string;
}


function smoothScrollTo(targetY: number, duration = 900) {
  const startY = window.scrollY;
  const distance = targetY - startY;
  const startTime = performance.now();

  function easeInOutQuad(t: number) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function step(now: number) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startY + distance * easeInOutQuad(progress));
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

export default function ScrollDownButton({ targetId }: ScrollDownButtonProps) {
  function handleClick() {
    const el = document.getElementById(targetId);
    if (!el) return;
    const targetY = el.getBoundingClientRect().top + window.scrollY;
    smoothScrollTo(targetY);
  }

  return (
    <button
      onClick={handleClick}
      aria-label="Ir a la siguiente sección"
      className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 animate-bounce rounded-full bg-white/70 p-2 text-jungle shadow-sm transition-colors hover:bg-white"
    >
      <ChevronDown className="h-6 w-6" />
    </button>
  );
}