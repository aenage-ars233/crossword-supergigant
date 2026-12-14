import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../../hooks';
import { AppRoute } from '../../const';
import Header from '../../components/header/header';
import './main-page.css';

export default function MainPage(): ReactNode {
  const isPlayerAuth = useAppSelector((state) => state.playerData.isAuth);

  if (!isPlayerAuth) {
    return <Navigate to={AppRoute.Welcome} />
  }

  return (
    <div className="main-page">
      <Header />
      <div className="main-page__content">Контент главной страницы</div>
    </div>
  );
}
