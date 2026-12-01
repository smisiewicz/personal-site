'use client';

import { hasPanel } from '@/lib/hive/nav';
import { useHiveState } from '@/stores/useHiveStore';

export function Copyright({ className = '' }: { className?: string }): React.JSX.Element {
  return (
    <p className={`font-mono text-[11px] tracking-[0.08em] text-hive-muted ${className}`}>
      © {new Date().getFullYear()} Sebastian Misiewicz
    </p>
  );
}

/** Desktop footer strip: input hint and copyright. */
export default function HudStatusBar(): React.JSX.Element {
  const focus = useHiveState((state) => state.focus);

  let hint = 'Scroll or select a cell to engage';
  if (hasPanel(focus)) hint = 'Esc to return · scroll past the end for the next cell';
  else if (focus.section !== null) hint = 'Select a node · Esc to return';

  return (
    <footer className="hud-enter hud-enter-bottom hud-bar-bottom fixed inset-x-0 bottom-0 z-30 flex h-14 items-end justify-between gap-6 px-7 pb-3 max-lg:hidden">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-hive-muted">
        <span aria-hidden="true" className="hud-blink mr-2 text-hive-cyan">
          ▮
        </span>
        {hint}
      </p>
      <Copyright />
    </footer>
  );
}
