import type { LifesTimer } from "../types/lifes";

export function getTimerString(timer: LifesTimer): string {
  let timerString = '';

  if (timer.hours) {
    timerString += `${timer.hours}:`;
  }

  if (timer.minutes >= 10) {
    timerString += `${timer.minutes}:`;
  } else {
    timerString += `0${timer.minutes}:`;
  }

  if (timer.seconds >= 10) {
    timerString += `${timer.seconds}`;
  } else {
    timerString += `0${timer.seconds}`;
  }

  return timerString;
}

export function getLifesTimer(timerNumber: number): LifesTimer {
  const timer: LifesTimer = {
    hours: 0,
    minutes: 0,
    seconds: 0,
  };

  timer.hours = Math.floor(timerNumber / 3600);
  timer.minutes = Math.floor((timerNumber - (timer.hours * 3600)) / 60);
  timer.seconds = timerNumber - (timer.hours * 3600) - (timer.minutes * 60);

  return timer;
}

export function decrementTimer(timer: LifesTimer): LifesTimer {
  const totalSeconds = (timer.hours * 3600) + (timer.minutes * 60) + timer.seconds;

  return getLifesTimer(Math.max(totalSeconds - 1, 0));
}
