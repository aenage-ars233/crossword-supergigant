import type { ReactElement } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../hooks';
import { levels } from '../../data/levels';
import type { Level } from '../../types/levels';
import { rusLevelType } from '../../const';
import './level-modal.css';

const levelTasks = {
  crossword: 'Отгадайте все определения по горизонтали и вертикали',
  scanword: 'Отгадайте все определения и заполните поля',
};

type LevelModalProps = {
  onClose: () => void;
  onLifesRequired: () => void;
};

export default function LevelModal({onClose, onLifesRequired}: LevelModalProps): ReactElement {
  const { currentLevel, lifes } = useAppSelector((state) => state.playerData);
  const currentLevelInfo = levels.find(({id}) => id === currentLevel) as Level;

  const navigate = useNavigate();

  const handlePlayClick = () => {
    if (lifes <= 0) {
      onLifesRequired();
    } else {
      navigate(`/level/${currentLevel}`);
    }
  };

  return (
    <section className="level-modal">
      <header className="level-modal__header">
        <h2 className="level-modal__title">Уровень {currentLevelInfo.id}</h2>
        <button className="level-modal__close" type='button' onClick={() => onClose()}>
          <span className="visually-hidden">Закрыть окно</span>
        </button>
      </header>
      <div className="level-modal__content">
        <span className="level-modal__type">{rusLevelType[currentLevelInfo.type]}</span>
        <p className="level-modal__task">{levelTasks[currentLevelInfo.type]}</p>
        <button className="level-modal__play-button" type='button' onClick={handlePlayClick}>Играть</button>
      </div>
    </section>
  );
}
