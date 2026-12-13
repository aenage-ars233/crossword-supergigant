import type { ReactNode } from "react";
import './header.css';

export default function Header(): ReactNode {
  return (
    <header className="page-header">
      <h1 className="page-header__title">Кроссворд СуперГигант</h1>
      <a className="page-header__profile" href="#">Имя игрока</a>
      <a className="page-header__lifes" href="#">Кол-во жизней</a>
      <a className="page-header__lifes" href="#">Прогресс части</a>
      <a className="page-header__coins" href="#">Кол-во монет</a>
    </header>
  );
}
