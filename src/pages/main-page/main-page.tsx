import { useState } from 'react';
import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, A11y } from 'swiper/modules';
import { useAppSelector } from '../../hooks';
import { AppRoute } from '../../const';
import Header from '../../components/header/header';
import GamePart from '../../components/game-part/game-part';
import Modal from '../../components/modal/modal';
import LevelModal from '../../components/level-modal/level-modal';
import { gameParts } from '../../data/game-parts';
import './main-page.css';
import 'swiper/css';
import 'swiper/css/navigation';

export default function MainPage(): ReactNode {
  const [isLevelModalOpened, setIsModalOpened] = useState(false);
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
          modules={[Navigation, A11y]}
          spaceBetween={0}
          slidesPerView={1}
          navigation
          direction='horizontal'
          initialSlide={initialSlide}
        >
          {gameParts.map((gamePart) => (
            <SwiperSlide key={gamePart.id}>
              <GamePart part={gamePart} onLevelClick={() => setIsModalOpened(true)} />
            </SwiperSlide>
          ))}
        </Swiper>
      </main>
      {isLevelModalOpened && (
      <Modal onClose={() => setIsModalOpened(false)}>
        <LevelModal onClose={() => setIsModalOpened(false)} />
      </Modal>
      )}
    </div>
  );
}
