import { useEffect, type ReactElement } from 'react';
import { incrementCurrentGamePart } from '../../store/action';
import { useAppSelector, useAppDispatch } from '../../hooks';
import { gameParts } from '../../data/game-parts';
import './part-progress.css';
import type { TGamePart } from '../../types/game-parts';

export default function PartProgress(): ReactElement {
  const { currentGamePart, currentLevel } = useAppSelector((state) => state.playerData);
  const gamePart = gameParts.find((part) => part.id === currentGamePart) as TGamePart;
  const allLevelsCount = gamePart.levels.length;
  const completedLevelsCount = gamePart.levels.filter((item) => item.id < currentLevel).length;
  const isPartCompleted = completedLevelsCount === allLevelsCount;
  const hasNextGamePart = gameParts.some((part) => part.id === currentGamePart + 1);

  const dispatch = useAppDispatch();

  const progressWidth = isPartCompleted
    ? 100
    : Math.max(0, (completedLevelsCount / allLevelsCount) * 100);

  useEffect(() => {
    if (!isPartCompleted || !hasNextGamePart) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      dispatch(incrementCurrentGamePart());
    }, 1000);

    return () => window.clearTimeout(timeoutId);
  }, [currentGamePart, isPartCompleted, hasNextGamePart, dispatch]);

  return (
    <>
      <a className="part-progress" href='#'>
        <h2 className="part-progress__title">Часть {gamePart?.id}. {gamePart?.name}</h2>
        <div className="part-progress__progress">
          <div className="part-progress__line">
            <div className="part-progress__bar" style={{width: `${progressWidth}%`}}></div>
            <span className="part-progress__count">{completedLevelsCount}/{allLevelsCount}</span>
          </div>
          <img className="part-progress__chest" src='./img/chest.svg' width={55} height={55} alt='' />
        </div>
      </a>
    </>
  );
}
