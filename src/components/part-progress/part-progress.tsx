import type { ReactElement } from 'react';
import { useAppSelector } from '../../hooks';
import { gameParts } from '../../data/game-parts';
import './part-progress.css';
import type { TGamePart } from '../../types/game-parts';

export default function PartProgress(): ReactElement {
  const { currentGamePart, currentLevel } = useAppSelector((state) => state.playerData);
  const gamePart = gameParts.find((part) => part.id === currentGamePart) as TGamePart;
  const allLevelsCount = gamePart.levels.length;
  const completedLevelsCount = gamePart.levels.findIndex((item) => item.id === currentLevel);

  const progressWidth = allLevelsCount
    ? Math.max(0, (completedLevelsCount / allLevelsCount) * 100)
    : 0;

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
