import { useState, useEffect } from 'react';
import type { ReactElement } from 'react';
import { useAppSelector, useAppDispatch } from '../../hooks';
import { getLastLifesTimer, saveLastLifesTimer, clearLastLifesTimer } from '../../services/last-lifes-timer';
import { incrementLifes, setLifes, decrementLifes } from '../../store/action';
import { MAX_LIFES, LIFE_RESTORE_TIMER } from '../../const';
import { getTimerString, getLifesTimer, decrementTimer } from '../../utils/lifes';
import type { LifesTimer } from '../../types/lifes';
import './lifes.css';

function getOfflineLifesState(lifes: number, lastExitAt: Date | string | null) {
  const savedTimer = getLastLifesTimer();
  const timer = savedTimer ?? getLifesTimer(LIFE_RESTORE_TIMER);

  if (lifes >= MAX_LIFES || !savedTimer) {
    return { timer, lifes: null };
  }

  const lastExitTime = lastExitAt instanceof Date
    ? lastExitAt.getTime()
    : lastExitAt ? Date.parse(lastExitAt) : Number.NaN;
  const elapsedSeconds = Number.isFinite(lastExitTime)
    ? Math.max(Math.floor((Date.now() - lastExitTime) / 1000), 0)
    : 0;
  const timerSeconds = (timer.hours * 3600) + (timer.minutes * 60) + timer.seconds;

  if (elapsedSeconds < timerSeconds) {
    return {
      timer: getLifesTimer(timerSeconds - elapsedSeconds),
      lifes: null,
    };
  }

  const secondsAfterFirstRestore = elapsedSeconds - timerSeconds;
  const restoredLifes = 1 + Math.floor(secondsAfterFirstRestore / LIFE_RESTORE_TIMER);
  const updatedLifes = Math.min(lifes + restoredLifes, MAX_LIFES);
  const nextTimerSeconds = LIFE_RESTORE_TIMER - (secondsAfterFirstRestore % LIFE_RESTORE_TIMER);

  return {
    timer: getLifesTimer(nextTimerSeconds),
    lifes: updatedLifes,
  };
}

export default function Lifes(): ReactElement {
  const { lifes, lastExitAt } = useAppSelector((state) => state.playerData);
  const dispatch = useAppDispatch();
  const [offlineState] = useState(() => getOfflineLifesState(lifes, lastExitAt));
  const [timer, setTimer] = useState<LifesTimer>(offlineState.timer);

  useEffect(() => {
    if (offlineState.lifes !== null) {
      dispatch(setLifes(offlineState.lifes));
    }
  }, [dispatch, offlineState]);

  useEffect(() => {
    if (lifes >= MAX_LIFES || offlineState.lifes === MAX_LIFES) {
      if (lifes >= MAX_LIFES) {
        clearLastLifesTimer();
      }

      return;
    }

    const timeout = setTimeout(() => {
      const isIncrementLifes = timer.hours === 0 && timer.minutes === 0 && timer.seconds === 0;

      if (isIncrementLifes) {
        dispatch(incrementLifes());
        const restoredTimer = getLifesTimer(LIFE_RESTORE_TIMER - 1);
        setTimer(restoredTimer);
        saveLastLifesTimer(restoredTimer);
        return;
      }

      const nextTimer = decrementTimer(timer);
      setTimer(nextTimer);
      saveLastLifesTimer(nextTimer);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [dispatch, lifes, offlineState.lifes, timer]);

  const timerString = getTimerString(timer);

  return (
    <a className="lifes" href="#" onClick={() => dispatch(decrementLifes())}>
      <div className="lifes__count">
        <img className="lifes__count-icon" src='./img/heart.png' width={70} height={70} alt='Количество жизней:' />
        <b>{lifes}</b>
      </div>
      <p className="lifes__timer">
        {lifes === MAX_LIFES && 'Все'}
        {lifes < MAX_LIFES && timerString}
      </p>
      <span className="lifes__plus" />
    </a>
  );
}
