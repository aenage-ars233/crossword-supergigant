import type { ReactElement } from 'react';
import { useAppSelector } from '../../hooks';
import './level-button.css';

type LevelButtonProps = {
  levelId: number,
  onClick: () => void,
};

export default function LevelButton({levelId, onClick}: LevelButtonProps): ReactElement {
  const { currentLevel } = useAppSelector((state) => state.playerData);

  const isLevelCompleted = levelId < currentLevel;
  const isLevelAfter = levelId > currentLevel;

  const handleClick = () => {
    if (levelId === currentLevel) {
      onClick();
    }
  }

  return (
    <button
      className={`level-button ${isLevelCompleted && 'level-button--completed'} ${isLevelAfter && 'level-button--next'}`}
      disabled={isLevelCompleted || isLevelAfter}
      type='button'
      onClick={handleClick}
    >
      {isLevelCompleted ? '✔' : levelId}
    </button>
  );
}
