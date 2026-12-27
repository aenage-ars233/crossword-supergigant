import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { Navigate, useParams, useNavigate } from "react-router-dom";
import Coins from "../../components/coins/coins";
import { getLevelData, saveLevelData, clearLevelData } from "../../services/level-data";
import { useAppSelector, useAppDispatch } from "../../hooks";
import { AppRoute, rusLevelType, winCoins } from "../../const";
import { decrementLifes, incrementCurrentLevel, addCoins } from "../../store/action";
import { levels } from "../../data/levels";
import "./level-page.css";
import type { Level } from "../../types/levels";

export default function LevelPage(): ReactNode {
  const { isAuth, currentLevel, lifes } = useAppSelector((state) => state.playerData);
  const level = levels.find((item) => item.id === currentLevel) as Level;
  const cachedLevelData = getLevelData();
  const levelData = cachedLevelData || level.data;

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const initializedLevelId = useRef<number | null>(null);

  useEffect(() => {
    const levelId = Number(id);
    const isCurrentLevel = levelId === currentLevel;

    if (!isAuth || lifes <= 0 || !isCurrentLevel || initializedLevelId.current === levelId) {
      return;
    }

    if (getLevelData() === null) {
      saveLevelData(level.data);
    }
    initializedLevelId.current = levelId;
  }, [id, currentLevel, isAuth, lifes, level.data]);

  const isNavigateToMain = (lifes <= 0) || (Number(id) !== currentLevel);

  if (isNavigateToMain) {
    return <Navigate to={AppRoute.Main} />
  }

  if (!isAuth) {
    return <Navigate to={AppRoute.Welcome} />
  }

  const handleGameWin = () => {
    clearLevelData();
    dispatch(incrementCurrentLevel());
    dispatch(addCoins(winCoins[level.type]));
    navigate(AppRoute.Main);
  };

  const handleGameLoss = () => {
    clearLevelData();
    dispatch(decrementLifes());
    navigate(AppRoute.Main);
  };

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
          <button className="level-page__win" type="button" onClick={handleGameWin}>Выиграть</button>
          <button className="level-page__loss" type="button" onClick={handleGameLoss}>Проиграть</button>
        </div>
      </div>
    </div>
  );
}
