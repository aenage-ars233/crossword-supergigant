import { useState } from 'react';
import type { ReactElement } from 'react';
import { useAppSelector } from '../../hooks';
import { MAX_LIFES, LIFE_RESTORE_TIMER } from '../../const';
import { getTimerString, getLifesTimer } from '../../utils/lifes';
import type { LifesTimer } from '../../types/lifes';
import './lifes.css';

export default function Lifes(): ReactElement {
  const { lifes } = useAppSelector((state) => state.playerData);
  const [timer, setTimer] = useState<LifesTimer>({
    hours: getLifesTimer(LIFE_RESTORE_TIMER).hours,
    minutes: getLifesTimer(LIFE_RESTORE_TIMER).minutes,
    seconds: getLifesTimer(LIFE_RESTORE_TIMER).seconds,
  });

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
      {lifes < MAX_LIFES && <span className="lifes__plus" />}
    </a>
  );
}
