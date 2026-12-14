import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../../hooks";
import { AppRoute } from "../../const";
import "./level-page.css";

export default function LevelPage(): ReactNode {
  const isPlayerAuth = useAppSelector((state) => state.playerData.isAuth);

  if (!isPlayerAuth) {
    return <Navigate to={AppRoute.Welcome} />
  }

  return <div className="level-page">Уровень игры</div>;
}
