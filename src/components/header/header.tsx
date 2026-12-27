import type { ReactElement } from "react";
import Logo from "../logo/logo";
import PlayerProfile from "../player-profile/player-profile";
import Lifes from "../lifes/lifes";
import PartProgress from "../part-progress/part-progress";
import Coins from "../coins/coins";
import './header.css';

type HeaderProps = {
  isLifesModalOpened?: boolean;
  onLifesModalClose?: () => void;
};

export default function Header({isLifesModalOpened, onLifesModalClose}: HeaderProps): ReactElement {
  return (
    <header className="page-header">
      <Logo />
      <PlayerProfile />
      <Lifes isModalOpened={isLifesModalOpened} onModalClose={onLifesModalClose} />
      <PartProgress />
      <Coins />
    </header>
  );
}
