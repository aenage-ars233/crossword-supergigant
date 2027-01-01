import { useState, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import { Navigation, A11y } from 'swiper/modules';
import { useAppSelector } from '../../hooks';
import { getLevelData } from '../../services/level-data';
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
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [isLevelModalOpened, setIsLevelModalOpened] = useState(false);
  const [isLifesModalOpened, setIsLifesModalOpened] = useState(false);
  const [shouldReturnToLevelModal, setShouldReturnToLevelModal] = useState(false);
  const { isAuth, currentGamePart, currentLevel } = useAppSelector((state) => state.playerData);
  const cachedLevelData = getLevelData();
  const currentSlide = Math.max(0, gameParts.findIndex(({ id }) => id === currentGamePart));

  useEffect(() => {
    swiperRef.current?.slideTo(currentSlide);
  }, [currentSlide]);

  if (cachedLevelData !== null) {
    return <Navigate to={`/level/${currentLevel}`} />
  }

  if (!isAuth) {
    return <Navigate to={AppRoute.Welcome} />
  }

  const handleLifesRequired = () => {
    setShouldReturnToLevelModal(true);
    setIsLevelModalOpened(false);
    setIsLifesModalOpened(true);
  };

  const handleLifesModalClose = () => {
    setIsLifesModalOpened(false);

    if (shouldReturnToLevelModal) {
      setShouldReturnToLevelModal(false);
      setIsLevelModalOpened(true);
    }
  };

  return (
    <div className="main-page">
      <Header isLifesModalOpened={isLifesModalOpened} onLifesModalClose={handleLifesModalClose} />
      <main className="main-page__content">
        <Swiper
          modules={[Navigation, A11y]}
          spaceBetween={0}
          slidesPerView={1}
          navigation
          direction='horizontal'
          initialSlide={currentSlide}
          onSwiper={(swiper) => { swiperRef.current = swiper; }}
        >
          {gameParts.map((gamePart) => (
            <SwiperSlide key={gamePart.id}>
              <GamePart part={gamePart} onLevelClick={() => setIsLevelModalOpened(true)} />
            </SwiperSlide>
          ))}
        </Swiper>
      </main>
      {isLevelModalOpened && (
      <Modal onClose={() => setIsLevelModalOpened(false)}>
        <LevelModal onClose={() => setIsLevelModalOpened(false)} onLifesRequired={handleLifesRequired} />
      </Modal>
      )}
    </div>
  );
}
