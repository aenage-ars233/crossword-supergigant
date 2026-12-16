import type { ReactElement } from "react";
import { useAppSelector } from "../../hooks";
import './coins.css';

export default function Coins(): ReactElement {
  const { coins } = useAppSelector((state) => state.playerData);

  return (
    <>
      <a className="coins" href="#">
        <img className="coins__icon" src="./img/coin.svg" width={50} height={50} alt="Количество монет:" />
        <b>{coins}</b>
        <span className="coins__plus" />
      </a>
    </>
  );
}
