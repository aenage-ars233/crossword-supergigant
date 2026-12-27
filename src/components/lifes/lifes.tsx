import { useState, useEffect } from 'react';
import type { ReactElement } from 'react';
import Modal from '../modal/modal';
import { useAppSelector, useAppDispatch } from '../../hooks';
import { getLastLifesTimer, saveLastLifesTimer, clearLastLifesTimer } from '../../services/last-lifes-timer';
import { incrementLifes, setLifes, restoreLifes, subtractCoins } from '../../store/action';
import { MAX_LIFES, LIFE_RESTORE_TIMER, Price } from '../../const';
import { getTimerString, getLifesTimer, decrementTimer } from '../../utils/lifes';
import type { LifesTimer } from '../../types/lifes';
import './lifes.css';

type LifesProps = {
  isModalOpened?: boolean;
  onModalClose?: () => void;
};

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

export default function Lifes({isModalOpened = false, onModalClose}: LifesProps): ReactElement {
  const { lifes, lastExitAt, coins } = useAppSelector((state) => state.playerData);
  const dispatch = useAppDispatch();
  const [offlineState] = useState(() => getOfflineLifesState(lifes, lastExitAt));
  const [timer, setTimer] = useState<LifesTimer>(offlineState.timer);
  const [isLocalLifesModalOpened, setIsLocalLifesModalOpened] = useState(false);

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

  const handleRestoreClick = () => {
    if (coins >= Price.RESTORE_LIFES) {
      dispatch(subtractCoins(Price.RESTORE_LIFES));
      dispatch(restoreLifes());
    }
  }

  const handleLifesModalClose = () => {
    setIsLocalLifesModalOpened(false);
    onModalClose?.();
  };

  return (
    <>
      <a className="lifes" href="#" onClick={() => setIsLocalLifesModalOpened(true)}>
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
      {(isLocalLifesModalOpened || isModalOpened) && (
      <Modal onClose={handleLifesModalClose}>
        <section className="lifes-modal">
          <div className="lifes-modal__header">
            <h2 className="lifes-modal__title">Получите жизни!</h2>
            <button className="lifes-modal__close" type="button" onClick={handleLifesModalClose}>
              <span className="visually-hidden">Закрыть окно</span>
            </button>
          </div>
          <div className="lifes-modal__content">
            <div className="lifes-modal__counter">
              <img src='./img/heart.png' width={170} height={170} alt='Количество жизней:' />
              <b>{lifes}</b>
            </div>
            {lifes < MAX_LIFES && (
              <>
                <p className="lifes-modal__text">До восстановления осталось:</p>
                <b>{timerString}</b>
              </>
            )}
            {lifes >= MAX_LIFES && (
              <p className="lifes-modal__text">Все жизни восстановлены!</p>
            )}
            <button className="lifes-modal__restore-button" type='button' disabled={lifes >= MAX_LIFES} onClick={handleRestoreClick}>
              <span>Восполнить</span>
              <img src='./img/coin.svg' width={30} height={30} alt='Стоимость:' />
              <b>{Price.RESTORE_LIFES}</b>
            </button>
          </div>
        </section>
      </Modal>
      )}
    </>
  );
}
