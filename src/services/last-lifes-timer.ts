import type { LifesTimer } from "../types/lifes";

const LAST_LIFES_TIMER_KEY = 'lastLifesTimer';

export function getLastLifesTimer(): LifesTimer | null {
  const lastLifesTimer = localStorage.getItem(LAST_LIFES_TIMER_KEY);

  if (lastLifesTimer) {
    return JSON.parse(lastLifesTimer);
  }

  return null;
}

export function saveLastLifesTimer(timer: LifesTimer): void {
  localStorage.setItem(LAST_LIFES_TIMER_KEY, JSON.stringify(timer));
}

export function clearLastLifesTimer(): void {
  localStorage.removeItem(LAST_LIFES_TIMER_KEY);
}
