import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../../hooks';
import { AppRoute } from '../../const';
import Header from '../../components/header/header';
import GamePart from '../../components/game-part/game-part';
import { gameParts } from '../../data/game-parts';
import './main-page.css';

export default function MainPage(): ReactNode {
  const isPlayerAuth = useAppSelector((state) => state.playerData.isAuth);

  if (!isPlayerAuth) {
    return <Navigate to={AppRoute.Welcome} />
  }

  return (
    <div className="main-page">
      <Header />
      <main className="main-page__content">
        <GamePart part={gameParts[0]} />
      </main>
    </div>
  );
}
