import type { ReactNode } from "react";
import { useAppSelector } from "../../hooks";
import './header.css';

export default function Header(): ReactNode {
  const playerData = useAppSelector((state) => state.playerData);

  return (
    <header className="page-header">
      <h1 className="page-header__title">Кроссворд СуперГигант</h1>
      <a className="page-header__profile" href="#">{playerData.name}</a>
      <a className="page-header__lifes" href="#">Кол-во жизней: <b>{playerData.lifes}</b></a>
      <a className="page-header__lifes" href="#">Прогресс части</a>
      <a className="page-header__coins" href="#">Кол-во монет: <b>{playerData.coins}</b></a>
    </header>
  );
}
