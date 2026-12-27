import type { ReactNode } from "react";
import { Navigate, useParams } from "react-router-dom";
import { useAppSelector } from "../../hooks";
import { AppRoute } from "../../const";
import "./level-page.css";

export default function LevelPage(): ReactNode {
  const { isAuth, currentLevel, lifes } = useAppSelector((state) => state.playerData);

  const { id } = useParams();

  const isNavigateToMain = (lifes <= 0) || (Number(id) !== currentLevel);

  if (isNavigateToMain) {
    return <Navigate to={AppRoute.Main} />
  }

  if (!isAuth) {
    return <Navigate to={AppRoute.Welcome} />
  }

  return <div className="level-page">Уровень игры</div>;
}
