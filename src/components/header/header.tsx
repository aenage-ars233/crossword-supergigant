import type { ReactElement } from "react";
import Logo from "../logo/logo";
import PlayerProfile from "../player-profile/player-profile";
import Lifes from "../lifes/lifes";
import PartProgress from "../part-progress/part-progress";
import Coins from "../coins/coins";
import './header.css';

export default function Header(): ReactElement {
  return (
    <header className="page-header">
      <Logo />
      <PlayerProfile />
      <Lifes />
      <PartProgress />
      <Coins />
    </header>
  );
}
