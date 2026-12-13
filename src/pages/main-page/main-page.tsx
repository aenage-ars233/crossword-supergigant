import type { ReactNode } from 'react';
import Header from '../../components/header/header';
import './main-page.css';

export default function MainPage(): ReactNode {
  return (
    <div className="main-page">
      <Header />
      <div className="main-page__content">Контент главной страницы</div>
    </div>
  );
}
