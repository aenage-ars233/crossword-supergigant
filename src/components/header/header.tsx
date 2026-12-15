import type { ReactElement } from "react";
import Logo from "../logo/logo";
import PlayerProfile from "../player-profile/player-profile";
import Lifes from "../lifes/lifes";
import { useAppSelector } from "../../hooks";
import './header.css';

export default function Header(): ReactElement {
  const playerData = useAppSelector((state) => state.playerData);

  return (
    <header className="page-header">
      <Logo />
      <PlayerProfile />
      <Lifes />
      <a className="page-header__lifes" href="#">Прогресс части</a>
      <a className="page-header__coins" href="#">Кол-во монет: <b>{playerData.coins}</b></a>
    </header>
  );
}
