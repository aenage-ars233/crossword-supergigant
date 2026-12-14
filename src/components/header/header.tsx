import type { ReactElement } from "react";
import Logo from "../logo/logo";
import { useAppSelector } from "../../hooks";
import './header.css';

export default function Header(): ReactElement {
  const playerData = useAppSelector((state) => state.playerData);

  return (
    <header className="page-header">
      <Logo />
      <a className="page-header__profile" href="#">{playerData.name}</a>
      <a className="page-header__lifes" href="#">Кол-во жизней: <b>{playerData.lifes}</b></a>
      <a className="page-header__lifes" href="#">Прогресс части</a>
      <a className="page-header__coins" href="#">Кол-во монет: <b>{playerData.coins}</b></a>
    </header>
  );
}
