import type { ReactNode } from "react";
import { Navigate, useParams } from "react-router-dom";
import Coins from "../../components/coins/coins";
import { useAppSelector } from "../../hooks";
import { AppRoute, rusLevelType } from "../../const";
import { levels } from "../../data/levels";
import "./level-page.css";
import type { Level } from "../../types/levels";

export default function LevelPage(): ReactNode {
  const { isAuth, currentLevel, lifes } = useAppSelector((state) => state.playerData);
  const level = levels.find((item) => item.id === currentLevel) as Level;
  const levelData = level.data;

  const { id } = useParams();

  const isNavigateToMain = (lifes <= 0) || (Number(id) !== currentLevel);

  if (isNavigateToMain) {
    return <Navigate to={AppRoute.Main} />
  }

  if (!isAuth) {
    return <Navigate to={AppRoute.Welcome} />
  }

  return (
    <div className="level-page">
      <div className="level-page__container">
        <header className="level-page__header">
          <span className="level-page__id">{level.id}</span>
          <h2 className="level-page__type">{rusLevelType[level.type]}</h2>
          <p className="level-page__slogan">{level.slogan}</p>
          {(level.lossType === 'mistakes' && levelData.mistakes) &&
            <span className="level-page__mistakes">❌ {levelData.mistakes}</span>
          }
          <Coins />
        </header>
        <div className="level-page__body">
          Скоро тут будет компонент игры
        </div>
      </div>
    </div>
  );
}
