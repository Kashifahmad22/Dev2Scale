import type { KeyboardEvent } from "react";

/**
 * Arrow/Home/End support for a role="tablist" (automatic activation).
 * Attach to the tablist; the tabs are its [role="tab"] descendants.
 */
export function onTabListKeyDown(event: KeyboardEvent<HTMLElement>, active: number, select: (i: number) => void) {
  const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]'));
  if (!tabs.length) return;
  const last = tabs.length - 1;
  const next: Record<string, number> = {
    ArrowRight: active === last ? 0 : active + 1,
    ArrowDown: active === last ? 0 : active + 1,
    ArrowLeft: active === 0 ? last : active - 1,
    ArrowUp: active === 0 ? last : active - 1,
    Home: 0,
    End: last,
  };
  const target = next[event.key];
  if (target === undefined) return;
  event.preventDefault();
  select(target);
  tabs[target].focus();
}
