import { useState, useEffect } from 'react';
import type { ReactElement } from 'react';
import { useAppSelector, useAppDispatch } from '../../hooks';
import { saveLastLifesTimer, clearLastLifesTimer } from '../../services/last-lifes-timer';
import { incrementLifes } from '../../store/action';
import { MAX_LIFES, LIFE_RESTORE_TIMER } from '../../const';
import { getTimerString, getLifesTimer, decrementTimer } from '../../utils/lifes';
import type { LifesTimer } from '../../types/lifes';
import './lifes.css';

export default function Lifes(): ReactElement {
  const { lifes } = useAppSelector((state) => state.playerData);
  const dispatch = useAppDispatch();
  const [timer, setTimer] = useState<LifesTimer>(() => getLifesTimer(LIFE_RESTORE_TIMER));

  useEffect(() => {
    if (lifes >= MAX_LIFES) {
      clearLastLifesTimer();
      return;
    }

    const timeout = setTimeout(() => {
      const isIncrementLifes = timer.hours === 0 && timer.minutes === 0 && timer.seconds === 0;

      if (isIncrementLifes) {
        dispatch(incrementLifes());
        setTimer(decrementTimer(getLifesTimer(LIFE_RESTORE_TIMER)));
        return;
      }

      const nextTimer = decrementTimer(timer);

      setTimer(nextTimer);
      saveLastLifesTimer(nextTimer);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [dispatch, lifes, timer]);

  const timerString = getTimerString(timer);

  return (
    <a className="lifes" href="#">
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
