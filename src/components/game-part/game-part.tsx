import type { ReactElement } from 'react';
import type { TGamePart } from '../../types/game-parts';
import LevelButton from '../level-button/level-button';
import './game-part.css';

type GamePartProps = {
  part: TGamePart,
  onLevelClick: () => void;
};

export default function GamePart({part, onLevelClick}: GamePartProps): ReactElement {
  const { id, name, levels } = part;

  return (
    <>
      <section className="game-part" style={{backgroundImage: `url("./img/parts/part-${id}.webp")`}}>
        <div className="game-part__content">
          <div className="game-part__wrapper">
            <h2 className="game-part__title">{id}. {name}</h2>
            <ul className="game-part__levels-list">
              {levels.map((level) => (
                <li className="game-part__levels-item" key={level.id}>
                  <LevelButton levelId={level.id} onClick={() => onLevelClick()} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
