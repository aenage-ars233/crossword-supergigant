import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { useAppSelector } from '../../hooks';
import { AppRoute } from '../../const';
import Header from '../../components/header/header';
import GamePart from '../../components/game-part/game-part';
import { gameParts } from '../../data/game-parts';
import './main-page.css';
import 'swiper/css';
import 'swiper/css/navigation';

export default function MainPage(): ReactNode {
  const { isAuth, currentGamePart } = useAppSelector((state) => state.playerData);

  if (!isAuth) {
    return <Navigate to={AppRoute.Welcome} />
  }

  const initialSlide = Math.max(0, gameParts.findIndex(({ id }) => id === currentGamePart));

  return (
    <div className="main-page">
      <Header />
      <main className="main-page__content">
        <Swiper
          modules={[Navigation]}
          spaceBetween={0}
          slidesPerView={1}
          navigation
          direction='horizontal'
          initialSlide={initialSlide}
        >
          {gameParts.map((gamePart) => (
            <SwiperSlide key={gamePart.id}>
              <GamePart part={gamePart} />
            </SwiperSlide>
          ))}
        </Swiper>
      </main>
    </div>
  );
}
